param(
    [switch]$Build,
    [switch]$InteractiveWizard,
    [switch]$NoLaunch
)

$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
$nsisDir = Join-Path $projectRoot 'src-tauri\target\release\bundle\nsis'
$downloadsDir = Join-Path $env:USERPROFILE 'Downloads'
$installDir = Join-Path $env:LOCALAPPDATA 'Notchtiva'
$installedExe = Join-Path $installDir 'notchtiva.exe'
$legacyAtollDir = Join-Path $env:LOCALAPPDATA 'Atoll'
$legacyMachineUninst = Join-Path $env:ProgramFiles 'Notchtiva\uninstall.exe'

if ($Build) {
    Push-Location $projectRoot
    try {
        Write-Host 'Building Notchtiva UAC-free currentUser NSIS installer...'
        & npm run tauri build -- --bundles nsis
        if ($LASTEXITCODE -ne 0) {
            throw "Build failed with exit code $LASTEXITCODE"
        }
    }
    finally {
        Pop-Location
    }

    $builtInstaller = Get-ChildItem -Path $nsisDir -Filter 'Notchtiva_*_x64-setup.exe' -ErrorAction SilentlyContinue |
        Sort-Object LastWriteTime -Descending |
        Select-Object -First 1

    if (-not $builtInstaller) {
        throw "Built NSIS installer not found in $nsisDir"
    }

    if (-not (Test-Path $downloadsDir)) {
        New-Item -ItemType Directory -Path $downloadsDir | Out-Null
    }

    Get-ChildItem -Path $downloadsDir -Filter 'Atoll_*_x64-setup.exe' -ErrorAction SilentlyContinue |
        Remove-Item -Force -ErrorAction SilentlyContinue
    Get-ChildItem -Path $downloadsDir -Filter 'Notchtiva_*_x64-setup.exe' -ErrorAction SilentlyContinue |
        Where-Object { $_.Name -ne $builtInstaller.Name } |
        Remove-Item -Force -ErrorAction SilentlyContinue

    $downloadTarget = Join-Path $downloadsDir $builtInstaller.Name
    Copy-Item -Path $builtInstaller.FullName -Destination $downloadTarget -Force
    Write-Host "Copied installer to $downloadTarget"
}

$installer = $null
if (Test-Path $nsisDir) {
    $installer = Get-ChildItem -Path $nsisDir -Filter 'Notchtiva_*_x64-setup.exe' -ErrorAction SilentlyContinue |
        Sort-Object LastWriteTime -Descending |
        Select-Object -First 1
}
if (-not $installer -and (Test-Path $downloadsDir)) {
    $installer = Get-ChildItem -Path $downloadsDir -Filter 'Notchtiva_*_x64-setup.exe' -ErrorAction SilentlyContinue |
        Sort-Object LastWriteTime -Descending |
        Select-Object -First 1
}
if (-not $installer) {
    throw "No Notchtiva_*_x64-setup.exe installer found in $nsisDir or $downloadsDir"
}

Write-Host 'Stopping any running Notchtiva/Atoll instances...'
$running = Get-Process -Name 'notchtiva', 'atoll' -ErrorAction SilentlyContinue
if ($running) {
    $running | Stop-Process -Force
    $deadline = (Get-Date).AddSeconds(5)
    while ((Get-Process -Name 'notchtiva', 'atoll' -ErrorAction SilentlyContinue) -and (Get-Date) -lt $deadline) {
        Start-Sleep -Milliseconds 200
    }
}
if (Test-Path $legacyAtollDir) {
    Remove-Item -Path $legacyAtollDir -Recurse -Force -ErrorAction SilentlyContinue
}

$setupArgs = if ($InteractiveWizard) { '' } elseif ($NoLaunch) { '/P' } else { '/P /R' }

# Launch via Explorer using a temporary shortcut so Windows renders the NSIS progress UI
# directly on the active user desktop (WinSta0\Default), with zero UAC admin prompt.
$lnkPath = Join-Path $env:TEMP 'NotchtivaUserInstall.lnk'
$shell = New-Object -ComObject WScript.Shell
$sc = $shell.CreateShortcut($lnkPath)
$sc.TargetPath = $installer.FullName
$sc.Arguments = $setupArgs
$sc.WorkingDirectory = $installer.DirectoryName
$sc.Save()

Write-Host "Launching UAC-free installer: $($installer.FullName) $setupArgs"
Start-Process -FilePath 'explorer.exe' -ArgumentList "`"$lnkPath`"" | Out-Null

$deadline = (Get-Date).AddSeconds(12)
$installedOk = $false
while ((Get-Date) -lt $deadline) {
    Start-Sleep -Milliseconds 500
    $live = @(Get-Process -Name 'notchtiva' -ErrorAction SilentlyContinue)
    if ((Test-Path $installedExe) -and ($NoLaunch -or $live.Count -gt 0)) {
        $installedOk = $true
        break
    }
}

if ($installedOk -and (Test-Path $installedExe)) {
    $exeInfo = Get-Item $installedExe
    Write-Host ("Installed: {0} | FileVersion={1} | ProductVersion={2} | Length={3}" -f `
        $exeInfo.FullName, `
        $exeInfo.VersionInfo.FileVersion, `
        $exeInfo.VersionInfo.ProductVersion, `
        $exeInfo.Length)
} else {
    Write-Host 'Installer triggered on desktop (click Run anyway if SmartScreen prompts; progress UI installs cleanly without Admin UAC).'
}

if (Test-Path $legacyMachineUninst) {
    Write-Host "Note: previous per-machine install still exists at $legacyMachineUninst (optional one-time uninstall from Windows Installed Apps)."
}
