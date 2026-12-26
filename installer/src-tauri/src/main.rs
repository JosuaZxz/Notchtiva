#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use flate2::read::GzDecoder;
use serde::{Deserialize, Serialize};
use std::fs::{self, File};
use std::io::{Cursor, Read, Write};
use std::path::{Path, PathBuf};
use std::process::Command;
use std::time::Duration;
use tauri::{AppHandle, Emitter, Manager};

#[cfg(target_os = "windows")]
use std::os::windows::process::CommandExt;

#[cfg(target_os = "windows")]
use windows::core::HSTRING;
#[cfg(target_os = "windows")]
use windows::Win32::Foundation::{BOOL, CloseHandle, HWND, LPARAM, LRESULT, WPARAM};
#[cfg(target_os = "windows")]
use windows::Win32::Graphics::Dwm::{
    DwmEnableBlurBehindWindow, DwmSetWindowAttribute, DWMWINDOWATTRIBUTE, DWM_BB_BLURREGION,
    DWM_BB_ENABLE, DWM_BLURBEHIND,
};
#[cfg(target_os = "windows")]
use windows::Win32::Graphics::Gdi::{CreateRectRgn, DeleteObject, HGDIOBJ};
#[cfg(target_os = "windows")]
use windows::Win32::System::Diagnostics::ToolHelp::{
    CreateToolhelp32Snapshot, Process32FirstW, Process32NextW, PROCESSENTRY32W, TH32CS_SNAPPROCESS,
};
#[cfg(target_os = "windows")]
use windows::Win32::System::Registry::{
    RegCloseKey, RegCreateKeyExW, RegDeleteKeyW, RegDeleteValueW, RegOpenKeyExW, RegQueryValueExW,
    RegSetValueExW, HKEY, HKEY_CURRENT_USER, KEY_READ, KEY_WRITE, REG_DWORD,
    REG_OPTION_NON_VOLATILE, REG_SZ,
};
#[cfg(target_os = "windows")]
use windows::Win32::System::Threading::{OpenProcess, TerminateProcess, PROCESS_TERMINATE};
#[cfg(target_os = "windows")]
use windows::Win32::UI::Shell::{DefSubclassProc, RemoveWindowSubclass, SetWindowSubclass};
#[cfg(target_os = "windows")]
use windows::Win32::UI::WindowsAndMessaging::{
    GetWindowLongPtrW, SetForegroundWindow, SetWindowLongPtrW, SetWindowPos, ShowWindow,
    GWL_EXSTYLE, GWL_STYLE, SWP_FRAMECHANGED, SWP_NOMOVE, SWP_NOSIZE, SWP_SHOWWINDOW, SW_SHOW,
    WM_ERASEBKGND, WM_NCACTIVATE, WM_NCCALCSIZE, WM_NCDESTROY, WM_NCPAINT, WS_BORDER, WS_CAPTION,
    WS_CLIPSIBLINGS, WS_DLGFRAME, WS_EX_CLIENTEDGE, WS_EX_DLGMODALFRAME, WS_EX_WINDOWEDGE,
    WS_MAXIMIZEBOX, WS_MINIMIZEBOX, WS_POPUP, WS_SYSMENU, WS_THICKFRAME,
};

#[cfg(target_os = "windows")]
const FRAMELESS_SUBCLASS_ID: usize = 0x4E54_4354;

fn strip_outer_quotes(s: &str) -> String {
    s.trim().trim_matches('"').trim().to_string()
}

#[cfg(target_os = "windows")]
unsafe extern "system" fn setup_frameless_proc(
    hwnd: HWND,
    msg: u32,
    wparam: WPARAM,
    lparam: LPARAM,
    _uid: usize,
    _ref_data: usize,
) -> LRESULT {
    match msg {
        WM_NCCALCSIZE => return LRESULT(0),
        WM_NCPAINT => return LRESULT(0),
        WM_ERASEBKGND => return LRESULT(1),
        WM_NCACTIVATE => return DefSubclassProc(hwnd, msg, wparam, LPARAM(-1)),
        WM_NCDESTROY => {
            let _ = RemoveWindowSubclass(hwnd, Some(setup_frameless_proc), FRAMELESS_SUBCLASS_ID);
        }
        _ => {}
    }
    DefSubclassProc(hwnd, msg, wparam, lparam)
}

#[cfg(target_os = "windows")]
unsafe fn set_dwm_i32(hwnd: HWND, attr: i32, val: i32) {
    let _ = DwmSetWindowAttribute(
        hwnd,
        DWMWINDOWATTRIBUTE(attr),
        (&val as *const i32).cast(),
        std::mem::size_of::<i32>() as u32,
    );
}

#[cfg(target_os = "windows")]
fn apply_frameless_transparent_chrome(window: &tauri::WebviewWindow) {
    if let Ok(raw_hwnd) = window.hwnd() {
        let hwnd = HWND(raw_hwnd.0 as *mut std::ffi::c_void);
        unsafe {
            let _ = SetWindowSubclass(hwnd, Some(setup_frameless_proc), FRAMELESS_SUBCLASS_ID, 0);

            let style = GetWindowLongPtrW(hwnd, GWL_STYLE);
            let strip_style = (WS_CAPTION.0
                | WS_THICKFRAME.0
                | WS_MINIMIZEBOX.0
                | WS_MAXIMIZEBOX.0
                | WS_SYSMENU.0
                | WS_BORDER.0
                | WS_DLGFRAME.0) as isize;
            SetWindowLongPtrW(
                hwnd,
                GWL_STYLE,
                (style & !strip_style) | (WS_POPUP.0 | WS_CLIPSIBLINGS.0) as isize,
            );

            let ex = GetWindowLongPtrW(hwnd, GWL_EXSTYLE);
            let strip_ex = (WS_EX_WINDOWEDGE.0 | WS_EX_CLIENTEDGE.0 | WS_EX_DLGMODALFRAME.0) as isize;
            SetWindowLongPtrW(hwnd, GWL_EXSTYLE, ex & !strip_ex);

            // Prevent Windows 11 DWM from painting a rounded/Mica frame, outer border, or non-client shadow.
            set_dwm_i32(hwnd, 2, 1); // DWMWA_NCRENDERING_POLICY = DWMNCRP_DISABLED
            set_dwm_i32(hwnd, 33, 1); // DWMWA_WINDOW_CORNER_PREFERENCE = DWMWCP_DONOTROUND
            set_dwm_i32(hwnd, 34, 0xFFFF_FFFE_u32 as i32); // DWMWA_BORDER_COLOR = DWMWA_COLOR_NONE
            set_dwm_i32(hwnd, 38, 1); // DWMWA_SYSTEMBACKDROP_TYPE = DWMSBT_NONE
            set_dwm_i32(hwnd, 11, 1); // DWMWA_DISALLOW_PEEK
            set_dwm_i32(hwnd, 12, 1); // DWMWA_EXCLUDED_FROM_PEEK

            // Re-assert empty blur-behind region so per-pixel alpha stays crystal clear after style change.
            let region = CreateRectRgn(0, 0, -1, -1);
            let bb = DWM_BLURBEHIND {
                dwFlags: DWM_BB_ENABLE | DWM_BB_BLURREGION,
                fEnable: BOOL(1),
                hRgnBlur: region,
                fTransitionOnMaximized: BOOL(0),
            };
            let _ = DwmEnableBlurBehindWindow(hwnd, &bb);
            if !region.is_invalid() {
                let _ = DeleteObject(HGDIOBJ(region.0));
            }

            let _ = ShowWindow(hwnd, SW_SHOW);
            let _ = SetWindowPos(
                hwnd,
                HWND(std::ptr::null_mut()),
                0,
                0,
                0,
                0,
                SWP_NOMOVE | SWP_NOSIZE | SWP_FRAMECHANGED | SWP_SHOWWINDOW,
            );
            let _ = SetForegroundWindow(hwnd);
        }
    }
}

const APP_VERSION: &str = "0.5.4";
const APP_NAME: &str = "Notchtiva";
const APP_PUBLISHER: &str = "JosuaZxz";
const UNINST_SUBKEY: &str = "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\Notchtiva";
const RUN_SUBKEY: &str = "Software\\Microsoft\\Windows\\CurrentVersion\\Run";
const PAYLOAD_GZ: &[u8] = include_bytes!("../payload/notchtiva.exe.gz");
const UNCOMPRESSED_HINT_BYTES: u64 = 6_390_000;
const CREATE_NO_WINDOW: u32 = 0x0800_0000;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct SetupInfo {
    version: String,
    app_name: String,
    default_dir: String,
    existing_dir: Option<String>,
    existing_version: Option<String>,
    uninstall_mode: bool,
    payload_mb: f64,
    packed_mb: f64,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct ProgressEvent {
    pct: u8,
    stage: String,
    detail: String,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
struct InstallOptions {
    install_dir: String,
    create_desktop_shortcut: bool,
    start_with_windows: bool,
    default_style: String,
}

fn is_uninstall_mode() -> bool {
    std::env::args().any(|a| a.eq_ignore_ascii_case("--uninstall"))
}

fn default_install_dir() -> PathBuf {
    let local = std::env::var("LOCALAPPDATA")
        .or_else(|_| std::env::var("USERPROFILE").map(|u| format!("{u}\\AppData\\Local")))
        .unwrap_or_else(|_| "C:\\Users\\Default\\AppData\\Local".into());
    PathBuf::from(local).join(APP_NAME)
}

fn app_data_dir() -> PathBuf {
    let roaming = std::env::var("APPDATA")
        .or_else(|_| std::env::var("USERPROFILE").map(|u| format!("{u}\\AppData\\Roaming")))
        .unwrap_or_else(|_| "C:\\Users\\Default\\AppData\\Roaming".into());
    PathBuf::from(roaming).join("app.notchtiva.island")
}

fn start_menu_shortcut() -> PathBuf {
    let roaming = std::env::var("APPDATA").unwrap_or_default();
    PathBuf::from(roaming)
        .join("Microsoft")
        .join("Windows")
        .join("Start Menu")
        .join("Programs")
        .join("Notchtiva.lnk")
}

fn desktop_shortcut() -> PathBuf {
    let profile = std::env::var("USERPROFILE").unwrap_or_default();
    PathBuf::from(profile).join("Desktop").join("Notchtiva.lnk")
}

#[cfg(target_os = "windows")]
fn read_hkcu_string(subkey: &str, name: &str) -> Option<String> {
    unsafe {
        let mut hkey = HKEY::default();
        let sub = HSTRING::from(subkey);
        if RegOpenKeyExW(HKEY_CURRENT_USER, &sub, 0, KEY_READ, &mut hkey).is_err() {
            return None;
        }
        let val_name = HSTRING::from(name);
        let mut buf_len: u32 = 0;
        if RegQueryValueExW(hkey, &val_name, None, None, None, Some(&mut buf_len)).is_err()
            || buf_len == 0
        {
            let _ = RegCloseKey(hkey);
            return None;
        }
        let mut buf = vec![0u16; (buf_len as usize + 1) / 2];
        let ok = RegQueryValueExW(
            hkey,
            &val_name,
            None,
            None,
            Some(buf.as_mut_ptr() as *mut u8),
            Some(&mut buf_len),
        )
        .is_ok();
        let _ = RegCloseKey(hkey);
        if !ok {
            return None;
        }
        while buf.last() == Some(&0) {
            buf.pop();
        }
        let s = strip_outer_quotes(&String::from_utf16_lossy(&buf));
        if s.is_empty() { None } else { Some(s) }
    }
}

#[cfg(target_os = "windows")]
fn set_hkcu_string(hkey: HKEY, name: &str, val: &str) -> Result<(), String> {
    let val_name = HSTRING::from(name);
    let wide: Vec<u16> = val.encode_utf16().chain(std::iter::once(0)).collect();
    let bytes = unsafe { std::slice::from_raw_parts(wide.as_ptr() as *const u8, wide.len() * 2) };
    unsafe {
        RegSetValueExW(hkey, &val_name, 0, REG_SZ, Some(bytes))
            .ok()
            .map_err(|e| format!("Registry write failed ({name}): {e}"))
    }
}

#[cfg(target_os = "windows")]
fn set_hkcu_dword(hkey: HKEY, name: &str, val: u32) -> Result<(), String> {
    let val_name = HSTRING::from(name);
    let bytes = val.to_le_bytes();
    unsafe {
        RegSetValueExW(hkey, &val_name, 0, REG_DWORD, Some(&bytes))
            .ok()
            .map_err(|e| format!("Registry DWORD failed ({name}): {e}"))
    }
}

#[cfg(target_os = "windows")]
fn write_uninstall_entry(install_dir: &Path, exe_path: &Path, uninst_path: &Path, size_kb: u32) -> Result<(), String> {
    unsafe {
        let mut hkey = HKEY::default();
        let sub = HSTRING::from(UNINST_SUBKEY);
        RegCreateKeyExW(
            HKEY_CURRENT_USER,
            &sub,
            0,
            None,
            REG_OPTION_NON_VOLATILE,
            KEY_WRITE,
            None,
            &mut hkey,
            None,
        )
        .ok()
        .map_err(|e| format!("Cannot open Uninstall registry key: {e}"))?;

        let uninst_cmd = format!("\"{}\" --uninstall", uninst_path.display());
        let res = (|| {
            set_hkcu_string(hkey, "DisplayName", APP_NAME)?;
            set_hkcu_string(hkey, "DisplayVersion", APP_VERSION)?;
            set_hkcu_string(hkey, "Publisher", APP_PUBLISHER)?;
            set_hkcu_string(hkey, "InstallLocation", &install_dir.display().to_string())?;
            set_hkcu_string(hkey, "DisplayIcon", &format!("{},0", exe_path.display()))?;
            set_hkcu_string(hkey, "UninstallString", &uninst_cmd)?;
            set_hkcu_string(hkey, "QuietUninstallString", &uninst_cmd)?;
            set_hkcu_dword(hkey, "EstimatedSize", size_kb)?;
            set_hkcu_dword(hkey, "NoModify", 1)?;
            set_hkcu_dword(hkey, "NoRepair", 1)?;
            Ok(())
        })();
        let _ = RegCloseKey(hkey);
        res
    }
}

#[cfg(target_os = "windows")]
fn set_autostart(enabled: bool, exe_path: &Path) -> Result<(), String> {
    unsafe {
        let mut hkey = HKEY::default();
        let sub = HSTRING::from(RUN_SUBKEY);
        RegCreateKeyExW(
            HKEY_CURRENT_USER,
            &sub,
            0,
            None,
            REG_OPTION_NON_VOLATILE,
            KEY_WRITE,
            None,
            &mut hkey,
            None,
        )
        .ok()
        .map_err(|e| format!("Cannot open Run key: {e}"))?;
        let res = if enabled {
            set_hkcu_string(hkey, APP_NAME, &format!("\"{}\"", exe_path.display()))
        } else {
            let val_name = HSTRING::from(APP_NAME);
            let _ = RegDeleteValueW(hkey, &val_name);
            Ok(())
        };
        let _ = RegCloseKey(hkey);
        res
    }
}

#[cfg(target_os = "windows")]
fn remove_registry_entries() {
    unsafe {
        let mut hkey = HKEY::default();
        let run_sub = HSTRING::from(RUN_SUBKEY);
        if RegOpenKeyExW(HKEY_CURRENT_USER, &run_sub, 0, KEY_WRITE, &mut hkey).is_ok() {
            let val_name = HSTRING::from(APP_NAME);
            let _ = RegDeleteValueW(hkey, &val_name);
            let _ = RegCloseKey(hkey);
        }
        let uninst_sub = HSTRING::from(UNINST_SUBKEY);
        let _ = RegDeleteKeyW(HKEY_CURRENT_USER, &uninst_sub);
    }
}

#[cfg(target_os = "windows")]
fn kill_running_notchtiva() {
    let self_pid = std::process::id();
    unsafe {
        let Ok(snap) = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0) else {
            return;
        };
        let mut entry = PROCESSENTRY32W {
            dwSize: std::mem::size_of::<PROCESSENTRY32W>() as u32,
            ..Default::default()
        };
        if Process32FirstW(snap, &mut entry).is_ok() {
            loop {
                let len = entry.szExeFile.iter().position(|&c| c == 0).unwrap_or(entry.szExeFile.len());
                let name = String::from_utf16_lossy(&entry.szExeFile[..len]).to_lowercase();
                if entry.th32ProcessID != self_pid && (name == "notchtiva.exe" || name == "atoll.exe") {
                    if let Ok(handle) = OpenProcess(PROCESS_TERMINATE, false, entry.th32ProcessID) {
                        let _ = TerminateProcess(handle, 0);
                        let _ = CloseHandle(handle);
                    }
                }
                if Process32NextW(snap, &mut entry).is_err() {
                    break;
                }
            }
        }
        let _ = CloseHandle(snap);
    }
    std::thread::sleep(Duration::from_millis(350));
}

#[cfg(target_os = "windows")]
fn create_shortcut(lnk_path: &Path, target_exe: &Path, work_dir: &Path) -> Result<(), String> {
    if let Some(parent) = lnk_path.parent() {
        let _ = fs::create_dir_all(parent);
    }
    let script = concat!(
        "$ws = New-Object -ComObject WScript.Shell; ",
        "$s = $ws.CreateShortcut($env:N_LNK); ",
        "$s.TargetPath = $env:N_EXE; ",
        "$s.WorkingDirectory = $env:N_DIR; ",
        "$s.IconLocation = $env:N_EXE + ',0'; ",
        "$s.Description = 'Notchtiva desktop top-edge overlay'; ",
        "$s.Save()"
    );
    let status = Command::new("powershell")
        .args(["-NoProfile", "-NonInteractive", "-WindowStyle", "Hidden", "-Command", script])
        .env("N_LNK", lnk_path.as_os_str())
        .env("N_EXE", target_exe.as_os_str())
        .env("N_DIR", work_dir.as_os_str())
        .creation_flags(CREATE_NO_WINDOW)
        .status()
        .map_err(|e| format!("Failed creating shortcut: {e}"))?;
    if !status.success() {
        return Err("Shortcut helper exited with error".into());
    }
    Ok(())
}

fn write_initial_style(style_id: &str) {
    let dir = app_data_dir();
    if fs::create_dir_all(&dir).is_err() {
        return;
    }
    let cfg_path = dir.join("config.json");
    let mut obj: serde_json::Map<String, serde_json::Value> = fs::read_to_string(&cfg_path)
        .ok()
        .and_then(|raw| serde_json::from_str(&raw).ok())
        .unwrap_or_default();

    match style_id {
        "bezel-notch" => {
            obj.insert("shape".into(), "notch".into());
            obj.insert("theme".into(), "obsidian".into());
            obj.insert("pureNotch".into(), true.into());
            obj.insert("idleMode".into(), "sensor".into());
            obj.insert("alignment".into(), "center".into());
            obj.insert("verticalOffsetPx".into(), 0.into());
            obj.insert("scale".into(), 1.0.into());
            obj.insert("gameStrip".into(), false.into());
        }
        "normal-notch" => {
            obj.insert("shape".into(), "notch".into());
            obj.insert("theme".into(), "obsidian".into());
            obj.insert("pureNotch".into(), false.into());
            obj.insert("idleMode".into(), "sensor".into());
            obj.insert("alignment".into(), "center".into());
            obj.insert("verticalOffsetPx".into(), 0.into());
            obj.insert("scale".into(), 1.0.into());
        }
        "liquid-glass" => {
            obj.insert("shape".into(), "island".into());
            obj.insert("theme".into(), "liquid-glass".into());
            obj.insert("glassFinish".into(), "crystal".into());
            obj.insert("pureNotch".into(), false.into());
        }
        "capsule" => {
            obj.insert("shape".into(), "island".into());
            obj.insert("theme".into(), "obsidian".into());
            obj.insert("pureNotch".into(), false.into());
        }
        _ => return,
    }
    obj.entry("lyricOffsetSec").or_insert_with(|| 1.5.into());
    if let Ok(text) = serde_json::to_string_pretty(&obj) {
        let _ = fs::write(&cfg_path, text);
    }
}

fn emit_progress(app: &AppHandle, pct: u8, stage: &str, detail: &str) {
    let _ = app.emit(
        "setup://progress",
        ProgressEvent {
            pct,
            stage: stage.to_string(),
            detail: detail.to_string(),
        },
    );
}

#[tauri::command]
fn get_setup_info() -> SetupInfo {
    #[cfg(target_os = "windows")]
    let (existing_dir, existing_version) = (
        read_hkcu_string(UNINST_SUBKEY, "InstallLocation"),
        read_hkcu_string(UNINST_SUBKEY, "DisplayVersion"),
    );
    #[cfg(not(target_os = "windows"))]
    let (existing_dir, existing_version) = (None, None);

    SetupInfo {
        version: APP_VERSION.to_string(),
        app_name: APP_NAME.to_string(),
        default_dir: existing_dir
            .clone()
            .unwrap_or_else(|| default_install_dir().display().to_string()),
        existing_dir,
        existing_version,
        uninstall_mode: is_uninstall_mode(),
        payload_mb: (UNCOMPRESSED_HINT_BYTES as f64 / 1_048_576.0 * 100.0).round() / 100.0,
        packed_mb: (PAYLOAD_GZ.len() as f64 / 1_048_576.0 * 100.0).round() / 100.0,
    }
}

#[tauri::command]
async fn pick_install_dir(current: String) -> Option<String> {
    #[cfg(target_os = "windows")]
    {
        tauri::async_runtime::spawn_blocking(move || {
            let script = concat!(
                "Add-Type -AssemblyName System.Windows.Forms; ",
                "$d = New-Object System.Windows.Forms.FolderBrowserDialog; ",
                "$d.Description = 'Choose where to install Notchtiva'; ",
                "$d.ShowNewFolderButton = $true; ",
                "if ($env:N_CUR -and (Test-Path $env:N_CUR)) { $d.SelectedPath = $env:N_CUR }; ",
                "if ($d.ShowDialog() -eq 'OK') { [Console]::Out.Write($d.SelectedPath) }"
            );
            let out = Command::new("powershell")
                .args(["-NoProfile", "-Sta", "-WindowStyle", "Hidden", "-Command", script])
                .env("N_CUR", current)
                .creation_flags(CREATE_NO_WINDOW)
                .output()
                .ok()?;
            let s = String::from_utf8_lossy(&out.stdout).trim().to_string();
            if s.is_empty() {
                None
            } else {
                let p = PathBuf::from(&s);
                let final_p = if p
                    .file_name()
                    .is_some_and(|n| n.to_string_lossy().eq_ignore_ascii_case(APP_NAME))
                {
                    p
                } else {
                    p.join(APP_NAME)
                };
                Some(final_p.display().to_string())
            }
        })
        .await
        .ok()
        .flatten()
    }
    #[cfg(not(target_os = "windows"))]
    {
        let _ = current;
        None
    }
}

#[tauri::command]
async fn run_install(app: AppHandle, options: InstallOptions) -> Result<String, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let dir = PathBuf::from(strip_outer_quotes(&options.install_dir));
        if dir.as_os_str().is_empty() {
            return Err("Install folder cannot be empty.".into());
        }

        emit_progress(&app, 8, "Preparing environment", "Closing any running instance...");
        #[cfg(target_os = "windows")]
        kill_running_notchtiva();

        emit_progress(&app, 18, "Creating folder", &dir.display().to_string());
        fs::create_dir_all(&dir).map_err(|e| format!("Could not create folder: {e}"))?;

        let exe_path = dir.join("notchtiva.exe");
        let tmp_path = dir.join("notchtiva.exe.part");
        let mut decoder = GzDecoder::new(Cursor::new(PAYLOAD_GZ));
        let mut out_file =
            File::create(&tmp_path).map_err(|e| format!("Cannot write binary: {e}"))?;

        let mut buf = [0u8; 131_072];
        let mut written: u64 = 0;
        let mut last_pct: u8 = 0;
        loop {
            let n = decoder
                .read(&mut buf)
                .map_err(|e| format!("Payload extract failed: {e}"))?;
            if n == 0 {
                break;
            }
            out_file
                .write_all(&buf[..n])
                .map_err(|e| format!("Disk write failed: {e}"))?;
            written += n as u64;
            let pct = 20 + ((written.min(UNCOMPRESSED_HINT_BYTES) * 52) / UNCOMPRESSED_HINT_BYTES) as u8;
            if pct >= last_pct + 2 || written >= UNCOMPRESSED_HINT_BYTES {
                last_pct = pct;
                emit_progress(
                    &app,
                    pct.min(72),
                    "Extracting Notchtiva",
                    &format!("{:.1} MB written", written as f64 / 1_048_576.0),
                );
            }
        }
        out_file.flush().map_err(|e| e.to_string())?;
        drop(out_file);

        if exe_path.exists() {
            let _ = fs::remove_file(&exe_path);
        }
        fs::rename(&tmp_path, &exe_path).map_err(|e| format!("Could not finalize binary: {e}"))?;

        emit_progress(&app, 78, "Installing uninstaller", "Registering Windows Apps entry...");
        let uninst_path = dir.join("uninstall-notchtiva.exe");
        if let Ok(self_exe) = std::env::current_exe() {
            if self_exe != uninst_path {
                let _ = fs::copy(&self_exe, &uninst_path);
            }
        }

        emit_progress(&app, 86, "Creating shortcuts", "Adding Start Menu launcher...");
        #[cfg(target_os = "windows")]
        {
            let _ = create_shortcut(&start_menu_shortcut(), &exe_path, &dir);
            if options.create_desktop_shortcut {
                let _ = create_shortcut(&desktop_shortcut(), &exe_path, &dir);
            } else {
                let _ = fs::remove_file(desktop_shortcut());
            }
            let size_kb = (written / 1024).max(1) as u32;
            write_uninstall_entry(&dir, &exe_path, &uninst_path, size_kb)?;
            let _ = set_autostart(options.start_with_windows, &exe_path);
        }

        emit_progress(&app, 95, "Applying preferences", "Saving selected default notch style...");
        write_initial_style(&options.default_style);
        std::thread::sleep(Duration::from_millis(220));
        emit_progress(&app, 100, "Installed", &exe_path.display().to_string());
        Ok(exe_path.display().to_string())
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
fn launch_and_exit(app: AppHandle, install_dir: String) {
    let clean_dir = strip_outer_quotes(&install_dir);
    let exe = PathBuf::from(&clean_dir).join("notchtiva.exe");
    if exe.exists() {
        let mut cmd = Command::new(&exe);
        cmd.current_dir(PathBuf::from(&clean_dir));
        #[cfg(target_os = "windows")]
        cmd.creation_flags(CREATE_NO_WINDOW);
        let _ = cmd.spawn();
    }
    if let Some(w) = app.get_webview_window("setup") {
        let _ = w.destroy();
    }
}

#[tauri::command]
async fn run_uninstall(app: AppHandle, delete_user_data: bool) -> Result<(), String> {
    tauri::async_runtime::spawn_blocking(move || {
        emit_progress(&app, 15, "Stopping Notchtiva", "Closing active overlay...");
        #[cfg(target_os = "windows")]
        kill_running_notchtiva();

        #[cfg(target_os = "windows")]
        let install_dir = read_hkcu_string(UNINST_SUBKEY, "InstallLocation")
            .map(PathBuf::from)
            .unwrap_or_else(default_install_dir);
        #[cfg(not(target_os = "windows"))]
        let install_dir = default_install_dir();

        emit_progress(&app, 45, "Removing shortcuts", "Cleaning Start Menu & Desktop...");
        let _ = fs::remove_file(start_menu_shortcut());
        let _ = fs::remove_file(desktop_shortcut());

        emit_progress(&app, 68, "Removing app files", &install_dir.display().to_string());
        let _ = fs::remove_file(install_dir.join("notchtiva.exe"));
        #[cfg(target_os = "windows")]
        remove_registry_entries();

        if delete_user_data {
            emit_progress(&app, 84, "Cleaning settings", "Deleting saved preferences...");
            let _ = fs::remove_dir_all(app_data_dir());
        }

        // Schedule delayed removal of the running uninstaller binary and install directory.
        #[cfg(target_os = "windows")]
        {
            let uninst_exe = install_dir.join("uninstall-notchtiva.exe");
            let cmd_str = format!(
                "ping -n 2 127.0.0.1 >nul & del /F /Q \"{}\" & rmdir \"{}\"",
                uninst_exe.display(),
                install_dir.display()
            );
            let _ = Command::new("cmd")
                .args(["/C", &cmd_str])
                .creation_flags(CREATE_NO_WINDOW)
                .spawn();
        }

        emit_progress(&app, 100, "Removed", "Notchtiva has been uninstalled.");
        Ok(())
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
fn close_setup(app: AppHandle) {
    if let Some(w) = app.get_webview_window("setup") {
        let _ = w.destroy();
    }
}

fn main() {
    tauri::Builder::default()
        .setup(|app| {
            if let Some(win) = app.get_webview_window("setup") {
                #[cfg(target_os = "windows")]
                apply_frameless_transparent_chrome(&win);
                #[cfg(not(target_os = "windows"))]
                let _ = win.show();
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_setup_info,
            pick_install_dir,
            run_install,
            launch_and_exit,
            run_uninstall,
            close_setup,
        ])
        .run(tauri::generate_context!())
        .expect("error while running Notchtiva Setup");
}
