param(
  [string]$OutDir = "src-tauri\target\release\bundle\msix"
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$exe = Join-Path $root "src-tauri\target\release\notchtiva.exe"
if (-not (Test-Path $exe)) {
  throw "Build release executable first: npm run tauri build -- --bundles nsis"
}

$makeappx = Get-ChildItem "C:\Program Files (x86)\Windows Kits\10\bin\*\x64\makeappx.exe" -ErrorAction SilentlyContinue |
  Sort-Object FullName -Descending | Select-Object -First 1 -ExpandProperty FullName
if (-not $makeappx) {
  throw "makeappx.exe not found in Windows Kits 10 SDK."
}

$stage = Join-Path $root "src-tauri\target\msix-stage"
if (Test-Path $stage) { Remove-Item $stage -Recurse -Force }
New-Item -ItemType Directory -Force -Path (Join-Path $stage "Assets") | Out-Null

Copy-Item $exe (Join-Path $stage "notchtiva.exe")
Copy-Item (Join-Path $root "packaging\msix\AppxManifest.xml") (Join-Path $stage "AppxManifest.xml")
Copy-Item (Join-Path $root "src-tauri\icons\128x128.png") (Join-Path $stage "Assets\StoreLogo.png")
Copy-Item (Join-Path $root "src-tauri\icons\128x128.png") (Join-Path $stage "Assets\Square150x150Logo.png")
Copy-Item (Join-Path $root "src-tauri\icons\32x32.png") (Join-Path $stage "Assets\Square44x44Logo.png")

$outFull = Join-Path $root $OutDir
New-Item -ItemType Directory -Force -Path $outFull | Out-Null
$msixPath = Join-Path $outFull "Notchtiva_0.5.2_x64.msix"
& $makeappx pack /d $stage /p $msixPath /o
if ($LASTEXITCODE -ne 0) { throw "makeappx pack failed" }
Write-Host "MSIX package ready for Microsoft Partner Center upload: $msixPath"
