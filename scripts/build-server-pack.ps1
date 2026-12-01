<#
.SYNOPSIS
  Syncs ProgTech server-side files via packwiz and packages a ready-to-upload zip for PebbleHost (or any NeoForge host).

.DESCRIPTION
  Runs packwiz-installer-bootstrap.jar (-g -s server) inside server-export/ so only
  server-compatible mods, config/, defaultconfigs/, and kubejs/ are downloaded (skipping
  all client-only mods and shaders). Then builds a Linux-compatible zip archive ready
  to upload to PebbleHost and unarchive into /home/container.

.EXAMPLE
  .\scripts\build-server-pack.ps1
  Builds server-export\ProgTech-Server-v0.1.0.zip from the published GitHub Pages pack.toml.

.EXAMPLE
  .\scripts\build-server-pack.ps1 -Local
  Temporarily runs `packwiz serve` against your local working tree (includes uncommitted edits).

.EXAMPLE
  .\scripts\build-server-pack.ps1 -Clean
  Wipes server-export\stage before syncing for a completely fresh download.

.EXAMPLE
  .\scripts\build-server-pack.ps1 -SftpHost uk151.pebblehost.com -SftpPort 2022 -SftpUser youruser.e3f3d7a4
  Builds the zip and uploads it to your server root via SFTP (prompts for your PebbleHost password).
#>
param(
  [string]$PackUrl = "https://mikemoller.github.io/progtech/pack.toml",
  [switch]$Local,
  [switch]$Clean,
  [switch]$NoZip,
  [string]$SftpHost = "",
  [int]$SftpPort = 2022,
  [string]$SftpUser = ""
)

$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
$toolsDir = Join-Path $repoRoot ".tools"
$exportDir = Join-Path $repoRoot "server-export"
$stageDir = Join-Path $exportDir "stage"
$bootstrapJar = Join-Path $toolsDir "packwiz-installer-bootstrap.jar"
$bootstrapUrl = "https://github.com/packwiz/packwiz-installer-bootstrap/releases/latest/download/packwiz-installer-bootstrap.jar"

# Read pack version & loader metadata from pack.toml
$packTomlPath = Join-Path $repoRoot "pack.toml"
$packToml = Get-Content -Raw $packTomlPath
$packVersion = if ($packToml -match '(?m)^version\s*=\s*"([^"]+)"') { $Matches[1] } else { "dev" }
$mcVersion = if ($packToml -match '(?m)^minecraft\s*=\s*"([^"]+)"') { $Matches[1] } else { "1.21.1" }
$nfVersion = if ($packToml -match '(?m)^neoforge\s*=\s*"([^"]+)"') { $Matches[1] } else { "unknown" }

# Ensure Java is available
if (-not (Get-Command java -ErrorAction SilentlyContinue)) {
  throw "Java was not found on PATH. Install Java (17 or 21) and try again."
}

# Ensure packwiz-installer-bootstrap.jar is cached in .tools/
if (-not (Test-Path $bootstrapJar)) {
  New-Item -ItemType Directory -Force -Path $toolsDir | Out-Null
  Write-Host "Downloading packwiz-installer-bootstrap.jar..." -ForegroundColor Cyan
  Invoke-WebRequest -Uri $bootstrapUrl -OutFile $bootstrapJar
}

# Prepare staging directory
if ($Clean -and (Test-Path $stageDir)) {
  Write-Host "Cleaning previous staging directory..." -ForegroundColor Yellow
  Remove-Item -Recurse -Force $stageDir
}
New-Item -ItemType Directory -Force -Path $stageDir | Out-Null

# Optional local packwiz serve (for testing uncommitted working-tree changes)
$serveProc = $null
if ($Local) {
  $packwiz = if (Get-Command packwiz -ErrorAction SilentlyContinue) { "packwiz" } else { "$env:USERPROFILE\.local\bin\packwiz.exe" }
  if (-not (Test-Path $packwiz) -and -not (Get-Command $packwiz -ErrorAction SilentlyContinue)) {
    throw "packwiz executable not found. Install packwiz or run without -Local."
  }
  $PackUrl = "http://127.0.0.1:8080/pack.toml"
  Write-Host "Starting temporary local 'packwiz serve' on 127.0.0.1:8080..." -ForegroundColor Cyan
  $serveProc = Start-Process -FilePath $packwiz -ArgumentList "serve", "--port", "8080" -WorkingDirectory $repoRoot -PassThru -WindowStyle Hidden
  Start-Sleep -Milliseconds 1200
}

# Run packwiz server-side sync inside stageDir
Write-Host ""
Write-Host "Syncing ProgTech v$packVersion (MC $mcVersion / NeoForge $nfVersion) server files..." -ForegroundColor Cyan
Write-Host "Source: $PackUrl" -ForegroundColor DarkGray

Push-Location $stageDir
try {
  & java -jar $bootstrapJar -g -s server $PackUrl
  if ($LASTEXITCODE -ne 0) {
    throw "packwiz-installer-bootstrap exited with code $LASTEXITCODE"
  }
} finally {
  Pop-Location
  if ($serveProc -and -not $serveProc.HasExited) {
    Stop-Process -Id $serveProc.Id -Force -ErrorAction SilentlyContinue
  }
}

# Collect server payload folders (exclude packwiz bookkeeping jars/json)
$excludeNames = @(
  "packwiz-installer-bootstrap.jar",
  "packwiz-installer.jar",
  "packwiz.json"
)
$payloadItems = Get-ChildItem -Path $stageDir | Where-Object { $excludeNames -notcontains $_.Name }

$modJars = Get-ChildItem -Path (Join-Path $stageDir "mods") -Filter "*.jar" -ErrorAction SilentlyContinue
Write-Host ""
Write-Host "Synced $($modJars.Count) server-side mod jars." -ForegroundColor Green
Write-Host "Payload entries: $(($payloadItems | ForEach-Object { $_.Name }) -join ', ')" -ForegroundColor DarkGray

if ($modJars.Count -eq 0) {
  throw "No mod jars were downloaded into $stageDir\mods. Check the packwiz output above."
}

$zipPath = Join-Path $exportDir "ProgTech-Server-v$packVersion.zip"

if (-not $NoZip) {
  if (Test-Path $zipPath) {
    Remove-Item -Force $zipPath
  }

  Write-Host "Packaging Linux-compatible zip: $zipPath" -ForegroundColor Cyan
  Push-Location $stageDir
  try {
    $relativeNames = $payloadItems | ForEach-Object { $_.Name }
    # Windows built-in bsdtar writes POSIX forward-slash paths so Pterodactyl/Linux Unarchive works cleanly
    & tar.exe -a -c -f $zipPath @relativeNames
    if ($LASTEXITCODE -ne 0) {
      throw "tar.exe failed with exit code $LASTEXITCODE"
    }
  } finally {
    Pop-Location
  }

  $sizeMB = [Math]::Round((Get-Item $zipPath).Length / 1MB, 2)
  Write-Host ""
  Write-Host "Ready! Built: $zipPath ($sizeMB MB)" -ForegroundColor Green
}

# Optional SFTP upload to PebbleHost (or any Pterodactyl host)
if ($SftpHost -and $SftpUser) {
  if ($NoZip -or -not (Test-Path $zipPath)) {
    throw "Cannot upload via SFTP when -NoZip is set."
  }
  if (-not (Get-Command scp -ErrorAction SilentlyContinue)) {
    throw "Windows OpenSSH scp.exe was not found on PATH."
  }

  $zipName = Split-Path -Leaf $zipPath
  Write-Host ""
  Write-Host "Uploading $zipName to sftp://$SftpUser@${SftpHost}:$SftpPort/ ..." -ForegroundColor Cyan
  Write-Host "Enter your PebbleHost SFTP password when prompted." -ForegroundColor Yellow

  # OpenSSH 9+ scp uses SFTP natively and supports interactive password prompts
  & scp -P $SftpPort $zipPath "${SftpUser}@${SftpHost}:/$zipName"
  if ($LASTEXITCODE -ne 0) {
    throw "SFTP upload failed with exit code $LASTEXITCODE"
  }
  Write-Host "Upload complete! In PebbleHost Files, right-click $zipName -> Unarchive, then delete the zip." -ForegroundColor Green
} else {
  Write-Host ""
  Write-Host "Next steps on PebbleHost:" -ForegroundColor Yellow
  Write-Host "  1. Upload $(Split-Path -Leaf $zipPath) to /home/container (via Files or SFTP)."
  Write-Host "     (On future updates: delete the old mods/ folder on the server first so removed mods don't linger.)"
  Write-Host "  2. In PebbleHost Files, right-click the zip -> Unarchive, then delete the zip."
  Write-Host "  3. Start the server (Java 21 + NeoForge $nfVersion)."
}
