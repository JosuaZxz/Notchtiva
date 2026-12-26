param(
  [switch]$BuildApp,
  [string]$OutDir = "$env:USERPROFILE\Downloads"
)

$ErrorActionPreference = "Stop"

$Root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$AppManifest = Join-Path $Root "src-tauri\Cargo.toml"
$AppExe = Join-Path $Root "src-tauri\target\release\notchtiva.exe"
$InstallerRoot = Join-Path $Root "installer"
$InstallerManifest = Join-Path $InstallerRoot "src-tauri\Cargo.toml"
$TargetDir = Join-Path $Root "src-tauri\target"
$PayloadDir = Join-Path $InstallerRoot "src-tauri\payload"
$PayloadGz = Join-Path $PayloadDir "notchtiva.exe.gz"
$IconDstDir = Join-Path $InstallerRoot "src-tauri\icons"

if ($BuildApp -or -not (Test-Path $AppExe)) {
  Write-Host "[1/4] Building Notchtiva release binary (with Tauri NSIS bundle)..."
  Push-Location $Root
  try {
    npm run tauri build -- --bundles nsis
    if ($LASTEXITCODE -ne 0) { throw "Tauri release build failed" }
  } finally {
    Pop-Location
  }
} else {
  Write-Host "[1/4] Reusing existing release binary: $AppExe"
}

Write-Host "[2/4] Syncing icons and compressing payload..."
New-Item -ItemType Directory -Force -Path $PayloadDir, $IconDstDir | Out-Null
Copy-Item -Force (Join-Path $Root "src-tauri\icons\icon.ico") (Join-Path $IconDstDir "icon.ico")
Copy-Item -Force (Join-Path $Root "src-tauri\icons\icon.png") (Join-Path $InstallerRoot "ui\icon.png")

if (Test-Path $PayloadGz) { Remove-Item -Force $PayloadGz }
$inStream = [System.IO.File]::OpenRead($AppExe)
try {
  $outStream = [System.IO.File]::Create($PayloadGz)
  try {
    $gzStream = New-Object System.IO.Compression.GZipStream($outStream, [System.IO.Compression.CompressionLevel]::Optimal)
    try {
      $inStream.CopyTo($gzStream)
    } finally {
      $gzStream.Dispose()
    }
  } finally {
    $outStream.Dispose()
  }
} finally {
  $inStream.Dispose()
}

$appSize = (Get-Item $AppExe).Length
$gzSize = (Get-Item $PayloadGz).Length
Write-Host ("Payload compressed: {0:N0} B -> {1:N0} B" -f $appSize, $gzSize)

Write-Host "[3/4] Compiling custom frameless setup executable..."
cargo build --release --manifest-path $InstallerManifest --target-dir $TargetDir
if ($LASTEXITCODE -ne 0) { throw "Setup cargo build failed" }

$BuiltSetup = Join-Path $TargetDir "release\notchtiva-setup.exe"
if (-not (Test-Path $BuiltSetup)) { throw "Built setup executable not found: $BuiltSetup" }

$PkgJson = Get-Content (Join-Path $Root "package.json") -Raw | ConvertFrom-Json
$Version = $PkgJson.version
$DestExe = Join-Path $OutDir "Notchtiva-Setup-$Version.exe"

Write-Host "[4/4] Copying installer to $DestExe ..."
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
Copy-Item -Force $BuiltSetup $DestExe

$item = Get-Item $DestExe
$hash = (Get-FileHash $DestExe -Algorithm SHA256).Hash
Write-Host ""
Write-Host ("Done: {0} ({1:N2} MB / {2:N0} bytes)" -f $item.FullName, ($item.Length / 1MB), $item.Length)
Write-Host "SHA-256: $hash"
