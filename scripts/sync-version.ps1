<#
.SYNOPSIS
  Syncs the modpack version from pack.toml (single source of truth) into all
  in-game UI, KubeJS, FancyMenu, Drippy Loading Screen, and README version targets.
#>
param(
  [string]$Version = ""
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$utf8NoBom = New-Object Text.UTF8Encoding($false)

$packPath = Join-Path $root "pack.toml"
$packContent = Get-Content -Raw $packPath

if (-not $Version) {
  if ($packContent -match '(?m)^version\s*=\s*"([^"]+)"') {
    $Version = $Matches[1]
  } else {
    throw "Could not read version from pack.toml"
  }
}

$mcVer = if ($packContent -match '(?m)^minecraft\s*=\s*"([^"]+)"') { $Matches[1] } else { "1.21.1" }
$nfVer = if ($packContent -match '(?m)^neoforge\s*=\s*"([^"]+)"') { $Matches[1] } else { "21.1.268" }

function Write-Utf8([string]$Path, [string]$Text) {
  $dir = Split-Path -Parent $Path
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  [IO.File]::WriteAllText($Path, $Text, $utf8NoBom)
}

# 1. Raw version file (read by Prism Launcher sync wrapper)
Write-Utf8 (Join-Path $root "config\progtech\version.txt") "$Version`n"

# 2. FancyMenu & Drippy in-game version banners
$fmAssets = Join-Path $root "config\fancymenu\assets\progtech"
Write-Utf8 (Join-Path $fmAssets "version_title.txt") "^^^§6§lProgTech §ev$Version §8• §bMC {`"placeholder`":`"mcversion`"} §8• §7NeoForge {`"placeholder`":`"loaderver`"} §8• §a{`"placeholder`":`"loadedmods`"} Mods^^^`n"
Write-Utf8 (Join-Path $fmAssets "version_loading.txt") "^^^§6§lProgTech §ev$Version §8— §bLoading {`"placeholder`":`"game_loading_progress`"}%^^^`n"
Write-Utf8 (Join-Path $fmAssets "version_pause.txt") "§6§lProgTech §ev$Version §8• §7MC {`"placeholder`":`"mcversion`"}`n"

# 3. FancyMenu window title
$fmOptsPath = Join-Path $root "config\fancymenu\options.txt"
if (Test-Path $fmOptsPath) {
  $fmOpts = Get-Content -Raw $fmOptsPath
  $fmOpts = $fmOpts -replace "S:custom_window_title\s*=\s*'[^']*';", "S:custom_window_title = 'ProgTech v$Version — Minecraft $mcVer';"
  Write-Utf8 $fmOptsPath $fmOpts
}

# 4. Drippy Early Loading Screen window title
$drOptsPath = Join-Path $root "config\drippyloadingscreen\options.txt"
if (Test-Path $drOptsPath) {
  $drOpts = Get-Content -Raw $drOptsPath
  $drOpts = $drOpts -replace "S:early_loading_window_title\s*=\s*'[^']*';", "S:early_loading_window_title = 'ProgTech v$Version — Loading...';"
  Write-Utf8 $drOptsPath $drOpts
}

# 5. KubeJS global version script
$kubeVer = @"
// ProgTech Modpack Version Registry (auto-synced from pack.toml by scripts/sync-version.ps1)
global.PROGTECH_VERSION = '$Version'
global.PROGTECH_MC_VERSION = '$mcVer'
global.PROGTECH_NEOFORGE_VERSION = '$nfVer'

console.info(``[ProgTech] Loaded ProgTech v`${global.PROGTECH_VERSION} (MC `${global.PROGTECH_MC_VERSION} / NeoForge `${global.PROGTECH_NEOFORGE_VERSION})``)
"@
Write-Utf8 (Join-Path $root "kubejs\startup_scripts\00_progtech_version.js") ($kubeVer + "`n")

# 6. README version badge
$readmePath = Join-Path $root "README.md"
if (Test-Path $readmePath) {
  $readme = Get-Content -Raw $readmePath
  $readmeUpdated = $readme -replace 'https://img\.shields\.io/badge/Version-v[0-9A-Za-z._-]+-C99D44', "https://img.shields.io/badge/Version-v$Version-C99D44"
  $readmeUpdated = $readmeUpdated -replace '\[!\[Version v[0-9A-Za-z._-]+\]', "[![Version v$Version]"
  if ($readmeUpdated -ne $readme) {
    Write-Utf8 $readmePath $readmeUpdated
  }
}

Write-Host "Synced ProgTech version v$Version (MC $mcVer / NeoForge $nfVer) across in-game, Prism, KubeJS, and README files."
