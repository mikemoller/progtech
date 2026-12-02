<#
.SYNOPSIS
  Syncs ProgTech server-side files via packwiz, packages a Linux-compatible zip, and optionally uploads it via SFTP.

.DESCRIPTION
  Runs packwiz-installer-bootstrap.jar (-g -s server) inside server-export/stage so only
  server-compatible mods, config/, defaultconfigs/, and kubejs/ are downloaded (skipping
  all client-only mods and shaders). Then builds server-export\ProgTech-Server-v<version>.zip
  ready to upload to PebbleHost and unarchive into /home/container.

  With -Upload, reads SFTP_HOST, SFTP_PORT, SFTP_USER, and (optional) SFTP_PASSWORD from
  the gitignored `.env` file in the repo root (or explicit parameters) and uploads the zip.

.EXAMPLE
  .\scripts\build-server-pack.ps1
  Builds server-export\ProgTech-Server-v0.1.0.zip from the published GitHub Pages pack.toml.

.EXAMPLE
  .\scripts\build-server-pack.ps1 -Upload
  Builds the zip and uploads it to PebbleHost using credentials in `.env`.

.EXAMPLE
  .\scripts\build-server-pack.ps1 -Upload -SkipBuild
  Uploads the already-built server-export\ProgTech-Server-v0.1.0.zip using `.env` without re-zipping.

.EXAMPLE
  .\scripts\build-server-pack.ps1 -Local
  Temporarily runs `packwiz serve` against your local working tree (includes uncommitted edits).
#>
param(
  [string]$PackUrl = "https://mikemoller.github.io/progtech/pack.toml",
  [switch]$Local,
  [switch]$Clean,
  [switch]$NoZip,
  [switch]$Upload,
  [switch]$SkipBuild,
  [string]$EnvFile = "",
  [string]$SftpHost = "",
  [int]$SftpPort = 0,
  [string]$SftpUser = ""
)

$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
$toolsDir = Join-Path $repoRoot ".tools"
$exportDir = Join-Path $repoRoot "server-export"
$stageDir = Join-Path $exportDir "stage"
$bootstrapJar = Join-Path $toolsDir "packwiz-installer-bootstrap.jar"
$bootstrapUrl = "https://github.com/packwiz/packwiz-installer-bootstrap/releases/latest/download/packwiz-installer-bootstrap.jar"

if (-not $EnvFile) {
  $EnvFile = Join-Path $repoRoot ".env"
}

function Read-DotEnv {
  param([string]$Path)
  $map = @{}
  if (-not (Test-Path $Path)) { return $map }
  foreach ($rawLine in Get-Content -Path $Path -Encoding UTF8) {
    $line = $rawLine.Trim()
    if (-not $line -or $line.StartsWith("#")) { continue }
    $idx = $line.IndexOf("=")
    if ($idx -lt 1) { continue }
    $key = $line.Substring(0, $idx).Trim()
    $val = $line.Substring($idx + 1).Trim()
    if (($val.StartsWith('"') -and $val.EndsWith('"')) -or ($val.StartsWith("'") -and $val.EndsWith("'"))) {
      if ($val.Length -ge 2) { $val = $val.Substring(1, $val.Length - 2) }
    }
    $map[$key] = $val
  }
  return $map
}

# Read pack version & loader metadata from pack.toml
$packTomlPath = Join-Path $repoRoot "pack.toml"
$packToml = Get-Content -Raw $packTomlPath
$packVersion = if ($packToml -match '(?m)^version\s*=\s*"([^"]+)"') { $Matches[1] } else { "dev" }
$mcVersion = if ($packToml -match '(?m)^minecraft\s*=\s*"([^"]+)"') { $Matches[1] } else { "1.21.1" }
$nfVersion = if ($packToml -match '(?m)^neoforge\s*=\s*"([^"]+)"') { $Matches[1] } else { "unknown" }

$zipPath = Join-Path $exportDir "ProgTech-Server-v$packVersion.zip"

if (-not $SkipBuild) {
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
}

# Upload via SFTP if -Upload or explicit SFTP host/user were provided
$shouldUpload = $Upload -or ($SftpHost -and $SftpUser)

if ($shouldUpload) {
  if ($NoZip -or -not (Test-Path $zipPath)) {
    throw "Zip file not found at $zipPath. Run without -NoZip / -SkipBuild first."
  }
  if (-not (Get-Command sftp -ErrorAction SilentlyContinue)) {
    throw "Windows OpenSSH sftp.exe was not found on PATH."
  }

  $dotEnv = Read-DotEnv -Path $EnvFile

  if (-not $SftpHost -and $dotEnv.ContainsKey("SFTP_HOST")) { $SftpHost = $dotEnv["SFTP_HOST"] }
  if (-not $SftpUser -and $dotEnv.ContainsKey("SFTP_USER")) { $SftpUser = $dotEnv["SFTP_USER"] }
  if ($SftpPort -eq 0 -and $dotEnv.ContainsKey("SFTP_PORT") -and $dotEnv["SFTP_PORT"]) {
    $SftpPort = [int]$dotEnv["SFTP_PORT"]
  }
  $sftpPassword = if ($dotEnv.ContainsKey("SFTP_PASSWORD")) { $dotEnv["SFTP_PASSWORD"] } else { "" }

  # Support pasting full `sftp://host:port` directly from PebbleHost SFTP Details
  if ($SftpHost -match '^(?:sftp://)?([^:/]+)(?::(\d+))?/?$') {
    $SftpHost = $Matches[1]
    if ($Matches[2] -and $SftpPort -eq 0) {
      $SftpPort = [int]$Matches[2]
    } elseif ($Matches[2] -and -not $PSBoundParameters.ContainsKey("SftpPort")) {
      $SftpPort = [int]$Matches[2]
    }
  }
  if ($SftpPort -eq 0) { $SftpPort = 2022 }

  if (-not $SftpHost -or -not $SftpUser) {
    throw "Missing SFTP_HOST or SFTP_USER. Fill them in $EnvFile (see .env.example) or pass -SftpHost and -SftpUser."
  }

  $zipName = Split-Path -Leaf $zipPath
  Write-Host ""
  Write-Host "Uploading $zipName to sftp://$SftpUser@${SftpHost}:$SftpPort/ ..." -ForegroundColor Cyan

  $askPassCmd = $null
  $prevAskPass = $env:SSH_ASKPASS
  $prevAskPassReq = $env:SSH_ASKPASS_REQUIRE
  $prevDisplay = $env:DISPLAY

  try {
    if ($sftpPassword) {
      $askPassCmd = Join-Path ([IO.Path]::GetTempPath()) ("progtech-askpass-" + [Guid]::NewGuid().ToString("N") + ".cmd")
      # Reads password from transient env var via PowerShell so all special characters are preserved verbatim
      Set-Content -Path $askPassCmd -Value "@echo off`r`npowershell.exe -NoProfile -Command `"[Console]::WriteLine(`$env:_PROGTECH_SFTP_PASSWORD)`"" -Encoding ASCII
      $env:_PROGTECH_SFTP_PASSWORD = $sftpPassword
      $env:SSH_ASKPASS = $askPassCmd
      $env:SSH_ASKPASS_REQUIRE = "force"
      if (-not $env:DISPLAY) { $env:DISPLAY = "1" }
    } else {
      Write-Host "No SFTP_PASSWORD in .env — enter your PebbleHost password when prompted." -ForegroundColor Yellow
    }

    # Use sftp (without -p) instead of scp so Pterodactyl/Wings doesn't reject trailing chmod/setstat calls
    $escapedZip = $zipPath -replace '\\', '/'
    $sftpCommands = "put `"$escapedZip`" `"/$zipName`"`nbye"
    $sftpCommands | & sftp -P $SftpPort -o BatchMode=no -o StrictHostKeyChecking=accept-new "${SftpUser}@${SftpHost}"
    if ($LASTEXITCODE -ne 0) {
      throw "SFTP upload failed with exit code $LASTEXITCODE"
    }

    Write-Host ""
    Write-Host "Upload complete!" -ForegroundColor Green
    Write-Host "Next on PebbleHost Files:" -ForegroundColor Yellow
    Write-Host "  1. (If updating an existing server) Delete the old mods/ folder first."
    Write-Host "  2. Right-click $zipName -> Unarchive, then delete $zipName."
    Write-Host "  3. Start/Restart the server."
  } finally {
    Remove-Item Env:_PROGTECH_SFTP_PASSWORD -ErrorAction SilentlyContinue
    if ($null -eq $prevAskPass) { Remove-Item Env:SSH_ASKPASS -ErrorAction SilentlyContinue } else { $env:SSH_ASKPASS = $prevAskPass }
    if ($null -eq $prevAskPassReq) { Remove-Item Env:SSH_ASKPASS_REQUIRE -ErrorAction SilentlyContinue } else { $env:SSH_ASKPASS_REQUIRE = $prevAskPassReq }
    if ($null -eq $prevDisplay) { Remove-Item Env:DISPLAY -ErrorAction SilentlyContinue } else { $env:DISPLAY = $prevDisplay }
    if ($askPassCmd -and (Test-Path $askPassCmd)) {
      Remove-Item -Force $askPassCmd -ErrorAction SilentlyContinue
    }
  }
} elseif (-not $SkipBuild) {
  Write-Host ""
  Write-Host "Next steps:" -ForegroundColor Yellow
  Write-Host "  - Fill in .env and run: .\scripts\build-server-pack.ps1 -Upload -SkipBuild"
  Write-Host "  - Or upload $(Split-Path -Leaf $zipPath) manually to /home/container -> Unarchive -> delete zip -> Start."
}
