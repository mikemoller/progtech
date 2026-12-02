<div align="center">

<img src="docs/assets/banner.png" alt="ProgTech â€” 1.21.1 NeoForge Tech & Magitech Modpack" width="100%" />

<br />

<img src="docs/assets/icon.png" alt="ProgTech Emblem" width="76" />

# ProgTech

**A lean, tactile tech-and-magitech progression modpack for Minecraft 1.21.1 NeoForge**  
*Built for solo play and small-group co-op â€” from hand-cranks and glass pipes to Fusion, Antimatter, and the ProgTech Singularity.*

[![Version v0.2.0](https://img.shields.io/badge/Version-v0.2.0-C99D44?style=for-the-badge)](pack.toml)
[![Minecraft 1.21.1](https://img.shields.io/badge/Minecraft-1.21.1-52A535?style=for-the-badge&logo=minecraft&logoColor=white)](https://www.minecraft.net/)
[![NeoForge 21.1.268](https://img.shields.io/badge/NeoForge-21.1.268-D46A28?style=for-the-badge)](https://neoforged.net/)
[![Java 21](https://img.shields.io/badge/Java-21-007396?style=for-the-badge&logo=openjdk&logoColor=white)](https://adoptium.net/)
[![Mods 70](https://img.shields.io/badge/Mods-70%20(55%20both%20%7C%2015%20client)-6E56CF?style=for-the-badge)](#curated-modlist)
[![Packwiz](https://img.shields.io/badge/Managed%20with-packwiz-3B82F6?style=for-the-badge)](https://packwiz.infra.link/)
[![Publish Packwiz](https://img.shields.io/github/actions/workflow/status/mikemoller/progtech/publish.yml?branch=main&style=for-the-badge&label=Pages%20%26%20CI)](https://github.com/mikemoller/progtech/actions/workflows/publish.yml)

[Overview](#overview) â€¢
[Progression](#progression) â€¢
[Art Pack & Custom UI](#art-pack-custom-ui--version-tracking) â€¢
[Installation](#installation) â€¢
[Dedicated Server](#dedicated-server) â€¢
[Curated Modlist](#curated-modlist) â€¢
[Shaders & Performance](#shaders-resource-packs--performance) â€¢
[Repository & Maintenance](#repository--maintenance)

</div>

---

## Overview

**ProgTech** is a tightly curated **70-mod** progression pack focused on multi-path automation, visible factory logistics, modular gear, Lua computers, and co-op boss raids â€” without kitchen-sink bloat or forced single-mod bottlenecks.

- **Four Playstyle Paths** â€” Progress through Tiers 0â€“4 your way: **Classic Tech** (**Actually Additions** & **Ender IO** â†’ **Mekanism**), **Mechanical** (**Create** â€” 100% optional), **Magitech** (**Neo Vitae** â€” 100% optional until the Capstone), and **Explorer/Raider** (**Silent Gear** & **Cataclysm**). All paths converge on the final **ProgTech Singularity**.
- **Reusable Blueprint Catalysts** â€” Nether exploration and **L_Ender's Cataclysm** boss drops unlock reusable Blueprint seeds that are **never consumed**. Craft stabilized catalysts via AA or Ender IO (`1Ã—`), or earn a **`2Ã—` bonus** with **Create Sequenced Assembly** or **Neo Vitae Blood Orbs**.
- **Fast 2Ã— Ore Doubling, Deep 5Ã— Endgame Curve** â€” Reach early automation fast and scale stepwise (stacks with Fortune III's ~2.2Ã— raw ore!):  
  `1.0Ã—` Furnace â†’ `1.2â€“1.33Ã—` Create *(opt.)* â†’ `1.5Ã—` **AA Crusher** â†’ `1.8Ã—+` **Ender IO SAG Mill** â†’ **`2.0Ã—` Mek Enrichment** â†’ `3.0Ã—` Mek Purification â†’ `4.0Ã—` Mek Injection â†’ **`5.0Ã—` Mek Dissolution** *(~11Ã— per ore block w/ Fortune III)*.
- **Guided 8-Chapter FTB Quests Book** â€” Team-shared unlocks with **per-player item rewards**, **Lootr** personal dungeon chests, a dedicated **Co-op Raid Board & Capstone** chapter, and automatic team **FTB Chunks** force-load unlocks (`0 â†’ 6 â†’ 12 â†’ 20 â†’ 36`) at tier milestones.
- **Custom Silent Gear Raid Materials** â€” Adds **Ancient Metal**, **Ignitium**, and **Cursium** materials via datapack alongside Silent Gear's Brass, Steel, Osmium, Refined Glowstone, and Refined Obsidian.
- **Lean & Performance-First** â€” Cleanly split into **55 shared** and **15 client-only** mods, shipping with **Sodium**, **Iris**, **Colorwheel** (Create Flywheel + shader support), **Lithium**, **FerriteCore**, **ModernFix**, **ImmediatelyFast**, and **Entity Culling**.

> [!NOTE]
> Looking for the full game-design philosophy, recipe gates, and balance rationale? Read [DESIGN.md](DESIGN.md).

---

## Progression

Progression spans **6 tiers** (**Tier 0 â†’ Tier 5**) plus the endgame capstone craft: **The ProgTech Singularity**.

| Tier | Raw Ore Yield | Logistics & Quarrying | Tech, Magic & Gear Highlights | Combat / Raid Milestone | Team Force-Loads |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **0 Â· Primitive** | `1.0Ã—` Furnace<br>`1.2Ã—` Millstone *(opt.)* | Belts/chutes *(opt.)*, hoppers | Silent Gear basics + optional Create & **Neo Vitae** starters | Overworld & Dungeons & Taverns | `0` |
| **1 Â· Early Automation** | `1.33Ã—` Create *(opt.)*<br>`1.5Ã—` **AA Crusher**<br>`1.8Ã—+` **Ender IO SAG Mill** | **Pretty Pipes**, **Ender IO Conduits**, Create *(opt.)* | Pick any path into Mekanism: **Actually Additions**, **Ender IO**, **Create** *(opt.)*, or **Neo Vitae** *(opt.)* | Early Dungeons & Nether Prep | `0` |
| **2 Â· Basic Electric** | **`2.0Ã—` Mek Enrichment** | Mekanism Transporters, **QuarryPlus** *(visible frame)* | Mekanism Generators, **CC: Tweaked**, AA Empowerer *(opt.)*, Steel Silent Gear | Nether Structures *(first Reusable Blueprint)* | `6` |
| **3 Â· Industrial & Magitech** | **`3.0Ã—` Mek Purification** | **Ender Quarry**, XU Transfer Nodes, Mining Turtles | Mekanism Jetpack, **CC:C Bridge** dashboards, Ender IO Vibrant/Octadic, Osmium Silent Gear | **Raid 1:** *Ancient Remnant* & *Netherite Monstrosity* | `12` |
| **4 Â· Digital & Nuclear** | **`4.0Ã—` Mek Injection** | **Refined Storage 2** *(Controller, Disks, Autocrafting, Local Wireless)* | **Mekanism Fission Reactor** *(+ Lua SCRAM scripts)*, Armored Jetpack, Netherite / Refined Glowstone gear | **Raid 2:** *The Harbinger* & *Ender Guardian* | `20` |
| **5 Â· Endgame & Capstone** | **`5.0Ã—` Mek Dissolution** *(~11Ã— w/ Fortune III)* | **Digital Miner**, **Entangloporter**, RS2 Cross-Dim, Quantum Quarry | **Fusion Reactor**, **Antimatter SPS**, **Angel Ring** *(64 GP)*, **MekaSuit**, MAX Silent Gear, Orb T6 | **Raid 3:** *Ignis*, *The Leviathan*, *Maledictus* â†’ **ProgTech Singularity** | `36` |

---

## Art Pack, Custom UI & Version Tracking

ProgTech ships with a bespoke **PureBDcraft-inspired comic magitech** art pack (angular faceted geometry, 45Â°-mitered steel/brass frames, pentagon rivets, 135Â° lighting, and controlled comic palettes) plus single-source-of-truth version syncing from [`pack.toml`](pack.toml):

- **Custom Launch & Loading Screens** â€” Styled NeoForge early-loading window and **Drippy Loading Screen** overlay featuring the ProgTech blueprint-vault backdrop, octagonal gear emblem, segmented cyan-to-violet energy progress bar, and live `ProgTech vX.Y.Z` loading progress.
- **Custom Title Screen & Pause Badge** â€” **FancyMenu** main menu over the ProgTech workshop-to-reactor panorama with subtle parallax, custom chamfered PureBDcraft buttons, custom window title & taskbar icon, and a bottom-left version pill on the in-game pause menu.
- **Live Version in Prism Launcher & In-Game** â€” `ProgTech.zip` bundles the custom ProgTech Prism icon (`progtech.png`) and [`progtech-launch.java`](progtech-launch.java), which automatically updates your Prism instance title/notes/icon after each Packwiz sync. In-game, the version appears on the launch screen, main menu, pause screen, window title, join banner, and `/progtech version`.
- **Upgraded 128Ã— Custom Item Art** â€” All 8 custom KubeJS items (Reusable Blueprint Seeds, Stabilized Tier Catalysts, Singularity Chassis, and The ProgTech Singularity) ship with PureBDcraft-compliant 128Ã— PNG-8 textures.

---

## Installation

### Prerequisites
- **Java 21** (required for Minecraft `1.21.1` + NeoForge `21.1.268`)
- **6 GB RAM** allocated to Minecraft (minimum recommended)

### Option 1: Prism Launcher *(Recommended â€” Auto-Updating)*

1. Open **Prism Launcher** and click **Add Instance â†’ Import**.
2. Paste the CI-generated instance URL and click **OK**:
   ```text
   https://mikemoller.github.io/progtech/ProgTech.zip
   ```
3. Click **Launch**!

> [!TIP]
> `ProgTech.zip` automatically configures Minecraft `1.21.1`, NeoForge `21.1.268`, 6 GB RAM, the custom **ProgTech** launcher icon, `packwiz-installer-bootstrap.jar`, and [`progtech-launch.java`](progtech-launch.java) pointing to `https://mikemoller.github.io/progtech/pack.toml`. Every time `main` updates, Prism syncs only changed mods, configs, quests, art, and KubeJS scripts â€” and refreshes your Prism instance version & icon â€” while leaving your worlds, keybinds, and resource packs untouched.
>
> *Upgrading an older Prism instance?* Either re-import `ProgTech.zip` (and copy over your `saves/`) or update your instance's **Settings â†’ Custom Commands** to:
> - **Pre-launch command:** `"$INST_JAVA" progtech-launch.java https://mikemoller.github.io/progtech/pack.toml`
> - **Post-exit command:** `"$INST_JAVA" progtech-launch.java --sync-only`

### Option 2: Modrinth `.mrpack` *(Manual / Pinned Releases)*

Tagged releases publish a standalone `ProgTech-<version>.mrpack` on the [Releases](https://github.com/mikemoller/progtech/releases) page, which can be imported into **Prism Launcher**, **Modrinth App**, or **ATLauncher**.

### First-Join Co-op Tip

When playing multiplayer, have everyone join **one shared FTB Team** (Inventory â†’ FTB Teams icon in the top-left). Base claims, team force-loaded chunks, and quest unlocks are shared automatically, while item rewards stay **per-player** and **Lootr** keeps dungeon chests individual.

---

## Dedicated Server

All mods and shaderpacks are strictly side-tagged (`both` vs `client`), so server syncs automatically exclude client-only mods (`Sodium`, `Iris`, `Colorwheel`, `FancyMenu`, `Drippy Loading Screen`, `Konkrete`, `Melody`, `Xaero's`, `AppleSkin`, `Mouse Tweaks`, `Athena`, `ImmediatelyFast`, `Entity Culling`, `Better Advanced Tooltips`) and shaders.

### Option 1: Direct Sync via `packwiz-installer-bootstrap` *(Linux / macOS / Windows)*

1. Install **Java 21** and a **NeoForge `21.1.268`** server in your server directory.
2. Download [`packwiz-installer-bootstrap.jar`](https://github.com/packwiz/packwiz-installer-bootstrap/releases/latest/download/packwiz-installer-bootstrap.jar) into the server directory and run:
   ```bash
   java -jar packwiz-installer-bootstrap.jar -g -s server https://mikemoller.github.io/progtech/pack.toml
   ```
   *(Re-run the same command anytime to update the server to the latest pack version.)*

### Option 2: Build a Ready-to-Upload Server Zip *(Windows / Panel Hosts)*

For hosted panels (Pterodactyl, PebbleHost, etc.), run the included helper script to sync server-only files and generate a Linux-compatible archive in `server-export/`:

```powershell
.\scripts\build-server-pack.ps1
```

Useful flags:
- `-Local` â€” Sync from your local working tree via `packwiz serve` (for testing uncommitted changes).
- `-Clean` â€” Wipe staging files before downloading fresh server jars.
- `-SftpHost <host> -SftpPort <port> -SftpUser <user>` â€” Upload the generated zip directly over SFTP.

### Recommended Server Settings

| Setting | Recommended Value | Notes |
| :--- | :--- | :--- |
| **JVM Memory** | `-Xms6G -Xmx8G` | Java 21 required |
| **`view-distance`** | `8` | Good balance for modded chunk generation |
| **`simulation-distance`** | `8` | Scales cleanly with Create & Mekanism factories |
| **World Backups** | **FTB Backups 3** *(pre-configured)* | Runs every 2 hours when players have been online (keeps 8 snapshots) |
| **Profiling** | `/spark profiler` | Built-in TPS & tick diagnostics |

---

## Curated Modlist

**70 pinned mods** (`55` server + client, `15` client-only) and **2 bundled client shaderpacks**.

<details>
<summary><strong>View full categorized mod breakdown</strong></summary>

### Tech & Automation (`both`)
- **Ender IO** â€” Classic single-block early tech: Stirling Generator, SAG Mill (`1.8Ã—+`), Alloy Smelter, Capacitors, Conduits
- **Actually Additions** (+ **Patchouli**) â€” Atomic Reconstructor, Crusher (`1.5Ã—`), Powered Furnace, Empowerer, and utility blocks
- **Mekanism** + **Mekanism Generators** â€” Core mid/late tech spine: `2Ã—â†’5Ã—` ore processing, chemistry, jetpacks, Fission, Fusion, Antimatter SPS
- **Create** + **Create Crafts & Additions** â€” 100% optional mechanical path: belts, contraptions, `2Ã—` Sequenced Assembly catalyst bonus, SUâ†”FE bridge
- **Additional Enchanted Miner / QuarryPlus** (+ **Scalable Cat's Force**) â€” Physical frame quarrying
- **Excessive Utilities** â€” Heavily balanced/gated; keeps Angel Ring (64 GP), Ender/Quantum Quarry, Transfer Nodes, Cursed Earth, Drums, Trash Cans, Magnum Torch
- **CC: Tweaked** + **Advanced Peripherals** + **CC:C Bridge** â€” Lua computers, turtles, Create & Refined Storage bridges

### Tools, Magic, Storage & Exploration (`both`)
- **Silent Gear** (+ **Silent Lib**) â€” Modular tools & armor with custom raid materials (*Ancient Metal*, *Ignitium*, *Cursium*)
- **Neo Vitae** â€” Blood Magic rewrite for 1.21.1 woven into tech tiers
- **Pretty Pipes** â€” Visible glass-tube item logistics for early/mid game
- **Sophisticated Storage** + **Sophisticated Backpacks** (+ **Sophisticated Core**)
- **Refined Storage 2** + **Refined Storage - Mekanism Integration** â€” Tier 4+ digital storage & autocrafting
- **L_Ender's Cataclysm** (+ **Curios API**, **Lionfish API**, **GeckoLib**) â€” Co-op raid bosses & progression blueprints
- **Dungeons and Taverns** + **Lootr** â€” Overworld/Nether structures with per-player loot chests

### Quests, Progression & Quality of Life
- **FTB Quests**, **FTB Chunks**, **FTB Teams**, **FTB Library**, **FTB XMod Compat**, **FTB Backups 3**, **Architectury API** (`both`)
- **KubeJS** + **Rhino**, **Almost Unified**, **Polymorph**, **Jade** (`both`)
- **EMI** + **JEI** (`both` â€” JEI runs alongside EMI for complete recipe visibility)
- **Leaves Be Gone** (+ **Puzzles Lib**), **Client Sort** (+ **Cloth Config API**), **Enhanced Workbenches** *(Project Table & Crafting Station)*, **spark**, **Aaron**, **Kotlin for Forge**, **MezzConfig**, **Modonomicon** (`both`)
- **Xaero's Minimap**, **Xaero's World Map**, **AppleSkin**, **Mouse Tweaks**, **Athena**, **Better Advanced Tooltips** (`client`)
- **FancyMenu**, **Drippy Loading Screen**, **Konkrete**, **Melody** (`client` â€” custom launch screen, main menu, pause badge, window title & icon)

### Performance & Rendering
- **Lithium**, **FerriteCore**, **ModernFix** (`both`)
- **Sodium**, **Iris Shaders**, **Colorwheel**, **ImmediatelyFast**, **Entity Culling** (`client`)
- **Bundled Shaderpacks (`client`):** *Complementary Reimagined r5.10* & *MakeUp - Ultra Fast 9.6b*

</details>

---

## Shaders, Resource Packs & Performance

### Bundled Shaders & Hardware Presets

Two shaderpacks are included out of the box, and **Colorwheel** automatically enables Iris compatibility with Create's Flywheel renderer.

| Setting | Mid-Range / 6 GB VRAM GPU | High-End PC |
| :--- | :--- | :--- |
| **Shader** | **MakeUp - Ultra Fast 9.6b** *(Performance preset, Shadows Low/Off, volumetrics off)* | **Complementary Reimagined r5.10** *(set `RP Support = Basic`)* |
| **Render Distance** | `8` chunks | `12â€“16` chunks |
| **Simulation Distance** | `6â€“8` chunks | `8â€“12` chunks |
| **Entity Distance** | `50â€“75%` | `100%` |
| **Flywheel / Create** | **ON** *(handled automatically by Colorwheel)* | **ON** |
| **Optional Resource Pack Res.** | `32x` *(avoid `64x` on 6 GB VRAM)* | `64x` or `128x` |

### Optional: PureBDcraft Resource Pack Support

ProgTech plays great with default textures, and also works cleanly with **PureBDcraft**. Because BDcraft's license does not permit third-party redistribution, base textures are not bundled in this repository:

1. Download **PureBDcraft 1.21** directly from [bdcraft.net](https://bdcraft.net/downloads/purebdcraft-minecraft/#dl-121) (`32x` for 6 GB VRAM GPUs, `64x`/`128x` for stronger systems).
2. Place the zip in your instance's `resourcepacks/` folder and enable any compatible BDcraft mod patches **above** the base `PureBDcraft` pack in the Resource Packs menu.
3. An optional generator for a `[32x] Pretty Pipes BDCraft` patch is also included at [`resourcepack-src/prettypipes-bdcraft/build.py`](resourcepack-src/prettypipes-bdcraft/build.py).

---

## Repository & Maintenance

```text
ProgTech/
â”œâ”€â”€ pack.toml / index.toml          # Packwiz pack manifest & file index
â”œâ”€â”€ progtech-launch.java            # Cross-platform Prism pre-launch & icon/version sync wrapper
â”œâ”€â”€ DESIGN.md                       # Complete progression & balance blueprint
â”œâ”€â”€ docs/assets/                    # Public README & GitHub Pages PureBDcraft banner/emblem art
â”œâ”€â”€ mods/                           # 70 pinned packwiz mod descriptors (.pw.toml)
â”œâ”€â”€ shaderpacks/                    # Bundled client-only shader descriptors
â”œâ”€â”€ kubejs/                         # Custom items (128x PureBDcraft art), tier gates, ore curve & version cmd
â”œâ”€â”€ config/ & defaultconfigs/       # FancyMenu/Drippy screens, FTB Quests (8 chapters), Almost Unified & configs
â”œâ”€â”€ resourcepack-src/               # Art pack generator & optional Pretty Pipes PureBDcraft patch builder
â”œâ”€â”€ scripts/                        # Version sync, server zip builder & versioned release helper
â””â”€â”€ .github/workflows/publish.yml   # GitHub Pages auto-update endpoint, Prism zip & .mrpack releases
```

### Local Development with `packwiz`

```bash
# Refresh index.toml after editing configs, quests, or KubeJS scripts
packwiz refresh

# Serve your local working tree for testing in Prism or a local server
packwiz serve
```

Pushing to `main` automatically rebuilds and deploys the GitHub Pages update endpoint (`pack.toml` and `ProgTech.zip`). Pushing a version tag (`v*`, or running `.\scripts\release.ps1 -Version <x.y.z>`) also exports a `.mrpack` and publishes a GitHub Release.
