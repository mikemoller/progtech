param(
  [Parameter(Mandatory = $true)]
  [string]$Version,
  [string]$Message = ""
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Push-Location $root

try {
  $packPath = Join-Path $root "pack.toml"
  $packContent = Get-Content -Raw $packPath
  $updated = $packContent -replace '(?m)^version\s*=\s*"[^"]+"', "version = `"$Version`""
  [IO.File]::WriteAllText($packPath, $updated, (New-Object Text.UTF8Encoding($false)))

  & (Join-Path $PSScriptRoot "sync-version.ps1") -Version $Version

  $packwiz = if (Get-Command packwiz -ErrorAction SilentlyContinue) { "packwiz" } else { "$env:USERPROFILE\.local\bin\packwiz.exe" }
  & $packwiz refresh

  $commitMsg = if ($Message) { "Release v${Version}: $Message" } else { "Release v$Version" }
  git add -A
  git commit -m $commitMsg
  git tag -a "v$Version" -m $commitMsg
  git push origin main --follow-tags
  Write-Host "Pushed v$Version! GitHub Actions will publish https://mikemoller.github.io/progtech/pack.toml and the v$Version release."
} finally {
  Pop-Location
}
