param(
  [string]$BaseUrl = "https://mikemoller.github.io/progtech",
  [switch]$SkipPureBDcraft
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$toolsDir = Join-Path $root ".tools"
$exportDir = Join-Path $root "client-export"
$bootstrapJar = Join-Path $toolsDir "packwiz-installer-bootstrap.jar"

New-Item -ItemType Directory -Force -Path $toolsDir, $exportDir | Out-Null

# Read version from pack.toml
$packToml = Get-Content -Raw (Join-Path $root "pack.toml")
if ($packToml -match 'version\s*=\s*"([^"]+)"') {
  $version = $Matches[1]
} else {
  $version = "0.1.0"
}

# Download latest packwiz-installer-bootstrap.jar if not cached
if (-not (Test-Path $bootstrapJar)) {
  Write-Host "Downloading packwiz-installer-bootstrap.jar..."
  Invoke-WebRequest -Uri "https://github.com/packwiz/packwiz-installer-bootstrap/releases/latest/download/packwiz-installer-bootstrap.jar" -OutFile $bootstrapJar
}

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$variants = @(
  @{ id = "32x"; label = "32x-Performance"; pureZip = "PureBDcraft  32x MC121.zip" },
  @{ id = "64x"; label = "64x-High";        pureZip = "PureBDcraft  64x MC121.zip" }
)

foreach ($v in $variants) {
  $vid = $v.id
  $defaultsDir = Join-Path $root "variants\$vid\defaults"
  $stageDir = Join-Path $env:TEMP "progtech-starter-$vid"
  if (Test-Path $stageDir) { Remove-Item -Recurse -Force $stageDir }
  New-Item -ItemType Directory -Force -Path "$stageDir\minecraft\config", "$stageDir\minecraft\resourcepacks" | Out-Null

  # Copy instance.cfg with updated BaseUrl
  $cfg = Get-Content -Raw (Join-Path $defaultsDir "instance.cfg")
  $cfg = $cfg -replace 'https://[^ \r\n]+/pack\.toml', "$BaseUrl/$vid/pack.toml"
  [IO.File]::WriteAllText((Join-Path $stageDir "instance.cfg"), $cfg, (New-Object Text.UTF8Encoding($false)))

  Copy-Item (Join-Path $defaultsDir "mmc-pack.json") (Join-Path $stageDir "mmc-pack.json")
  Copy-Item (Join-Path $defaultsDir "options.txt") (Join-Path $stageDir "minecraft\options.txt")
  Copy-Item (Join-Path $defaultsDir "config\iris.properties") (Join-Path $stageDir "minecraft\config\iris.properties")
  Copy-Item $bootstrapJar (Join-Path $stageDir "minecraft\packwiz-installer-bootstrap.jar")

  if (-not $SkipPureBDcraft) {
    $pureSrc = Join-Path $exportDir "purebdcraft\$($v.pureZip)"
    if (Test-Path -LiteralPath $pureSrc) {
      Copy-Item -LiteralPath $pureSrc -Destination (Join-Path $stageDir "minecraft\resourcepacks\$($v.pureZip)")
      Write-Host "[$vid] Bundled local $($v.pureZip)"
    } else {
      Write-Warning "[$vid] Local PureBDcraft not found at $pureSrc (building starter zip without base PureBDcraft)."
    }
  }

  $outZip = Join-Path $exportDir "ProgTech-$version-$($v.label)-Starter.zip"
  if (Test-Path $outZip) { Remove-Item -Force $outZip }
  [IO.Compression.ZipFile]::CreateFromDirectory($stageDir, $outZip, [IO.Compression.CompressionLevel]::Optimal, $false)
  Remove-Item -Recurse -Force $stageDir

  $mb = [math]::Round((Get-Item $outZip).Length / 1MB, 2)
  Write-Host "Created $outZip ($mb MB)"
}
