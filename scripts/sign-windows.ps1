param(
  [string]$PfxPath,
  [string]$PfxPassword,
  [string]$Thumbprint,
  [string]$TimestampUrl = "http://timestamp.digicert.com",
  [string]$AzureEndpoint,
  [string]$AzureAccount,
  [string]$AzureProfile
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$targets = @()
$exe = Join-Path $root "src-tauri\target\release\notchtiva.exe"
if (Test-Path $exe) { $targets += $exe }
$nsisDir = Join-Path $root "src-tauri\target\release\bundle\nsis"
if (Test-Path $nsisDir) {
  $targets += (Get-ChildItem $nsisDir -Filter "*.exe" | Select-Object -ExpandProperty FullName)
}
if ($targets.Count -eq 0) {
  throw "No release executables found. Run 'npm run tauri build -- --bundles nsis' first."
}

if ($AzureEndpoint -and $AzureAccount -and $AzureProfile) {
  foreach ($file in $targets) {
    Write-Host "Signing via Azure Trusted Signing: $file"
    artifact-signing-cli sign -e $AzureEndpoint -a $AzureAccount -c $AzureProfile $file
    if ($LASTEXITCODE -ne 0) { throw "Azure signing failed for $file" }
  }
} else {
  $signtool = Get-ChildItem "C:\Program Files (x86)\Windows Kits\10\bin\*\x64\signtool.exe" -ErrorAction SilentlyContinue |
    Sort-Object FullName -Descending | Select-Object -First 1 -ExpandProperty FullName
  if (-not $signtool) {
    throw "signtool.exe not found in Windows Kits 10 SDK."
  }

  foreach ($file in $targets) {
    $args = @("sign", "/fd", "SHA256", "/tr", $TimestampUrl, "/td", "SHA256")
    if ($PfxPath) {
      $args += @("/f", $PfxPath)
      if ($PfxPassword) { $args += @("/p", $PfxPassword) }
    } elseif ($Thumbprint) {
      $args += @("/sha1", $Thumbprint)
    } else {
      throw "Provide either -PfxPath, -Thumbprint, or Azure Trusted Signing parameters (-AzureEndpoint/-AzureAccount/-AzureProfile)."
    }
    $args += $file
    Write-Host "Signing with Authenticode signtool: $file"
    & $signtool @args
    if ($LASTEXITCODE -ne 0) { throw "signtool failed for $file" }
  }
}

$sumFile = Join-Path $nsisDir "SHA256SUMS.txt"
Get-FileHash $targets -Algorithm SHA256 |
  ForEach-Object { "$($_.Hash.ToLower())  $(Split-Path $_.Path -Leaf)" } |
  Out-File -Encoding ascii $sumFile
Write-Host "Wrote checksums to $sumFile"
