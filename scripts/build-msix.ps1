param(
  [string]$OutDir = "src-tauri\target\release\bundle\msix",
  [string]$IdentityName = "",
  [string]$Publisher = "",
  [string]$Version = ""
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$exe = Join-Path $root "src-tauri\target\release\notchtiva.exe"
if (-not (Test-Path $exe)) {
  throw "Build release executable first: npm run tauri build -- --bundles none"
}

$makeappx = Get-ChildItem "C:\Program Files (x86)\Windows Kits\10\bin\*\x64\makeappx.exe" -ErrorAction SilentlyContinue |
  Sort-Object FullName -Descending | Select-Object -First 1 -ExpandProperty FullName
if (-not $makeappx) {
  throw "makeappx.exe not found in Windows Kits 10 SDK."
}

$conf = Get-Content (Join-Path $root "src-tauri\tauri.conf.json") -Raw | ConvertFrom-Json
$appVersion = if ($Version) { $Version } else { [string]$conf.version }
$msixVersion = if ($appVersion -match '^\d+\.\d+\.\d+$') { "$appVersion.0" } else { $appVersion }

$stage = Join-Path $root "src-tauri\target\msix-stage"
if (Test-Path $stage) { Remove-Item $stage -Recurse -Force }
$assetsDir = Join-Path $stage "Assets"
New-Item -ItemType Directory -Force -Path $assetsDir | Out-Null

Copy-Item $exe (Join-Path $stage "notchtiva.exe")

# Load template manifest and stamp current version and optional Partner Center values.
[xml]$manifest = Get-Content (Join-Path $root "packaging\msix\AppxManifest.xml") -Raw
$manifest.Package.Identity.Version = $msixVersion
if ($IdentityName) { $manifest.Package.Identity.Name = $IdentityName }
if ($Publisher) { $manifest.Package.Identity.Publisher = $Publisher }
$manifest.Save((Join-Path $stage "AppxManifest.xml"))

# Generate exact Store-compliant PNG dimensions from the 512x512 master icon.
Add-Type -AssemblyName System.Drawing
$masterIconPath = Join-Path $root "src-tauri\icons\icon.png"
if (-not (Test-Path $masterIconPath)) {
  $masterIconPath = Join-Path $root "src-tauri\icons\128x128@2x.png"
}

function New-ResizedIcon {
  param(
    [string]$SourcePath,
    [string]$DestPath,
    [int]$Width,
    [int]$Height,
    [int]$InnerSize = 0
  )
  $src = [System.Drawing.Image]::FromFile($SourcePath)
  try {
    $bmp = New-Object System.Drawing.Bitmap $Width, $Height, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    try {
      $g = [System.Drawing.Graphics]::FromImage($bmp)
      try {
        $g.Clear([System.Drawing.Color]::Transparent)
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        if ($InnerSize -gt 0) {
          $x = [int](($Width - $InnerSize) / 2)
          $y = [int](($Height - $InnerSize) / 2)
          $g.DrawImage($src, $x, $y, $InnerSize, $InnerSize)
        } else {
          $g.DrawImage($src, 0, 0, $Width, $Height)
        }
      } finally {
        $g.Dispose()
      }
      $bmp.Save($DestPath, [System.Drawing.Imaging.ImageFormat]::Png)
    } finally {
      $bmp.Dispose()
    }
  } finally {
    $src.Dispose()
  }
}

New-ResizedIcon -SourcePath $masterIconPath -DestPath (Join-Path $assetsDir "StoreLogo.png") -Width 50 -Height 50
New-ResizedIcon -SourcePath $masterIconPath -DestPath (Join-Path $assetsDir "Square44x44Logo.png") -Width 44 -Height 44
New-ResizedIcon -SourcePath $masterIconPath -DestPath (Join-Path $assetsDir "Square150x150Logo.png") -Width 150 -Height 150
New-ResizedIcon -SourcePath $masterIconPath -DestPath (Join-Path $assetsDir "Wide310x150Logo.png") -Width 310 -Height 150 -InnerSize 120

$outFull = Join-Path $root $OutDir
New-Item -ItemType Directory -Force -Path $outFull | Out-Null
$msixPath = Join-Path $outFull ("Notchtiva_{0}_x64.msix" -f $appVersion)
& $makeappx pack /d $stage /p $msixPath /o
if ($LASTEXITCODE -ne 0) { throw "makeappx pack failed" }

if ($manifest.Package.Identity.Publisher -match 'NOTCHTIVA-PARTNER-CENTER-PUBLISHER-ID') {
  Write-Warning "MSIX packed with placeholder Publisher ID. Pass -IdentityName and -Publisher from Microsoft Partner Center before Store upload."
} else {
  Write-Host "MSIX package ready for Microsoft Partner Center upload: $msixPath"
}
