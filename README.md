# ProgTech (Minecraft 1.21.1 NeoForge)

A lean, tactile tech-and-magitech modpack built for **3 friends** (and equally rewarding **solo**), managed with **`packwiz`**.

See [DESIGN.md](DESIGN.md) for the complete game-design blueprint, tier table, and progression philosophy.

---

## What's Inside

- **Loader:** Minecraft `1.21.1` · NeoForge `21.1.268` · **Java 21 required**
- **60 pinned mods**, **2 client shaderpacks** (*Complementary Reimagined r5.10* & *MakeUp - Ultra Fast 9.6b*), and **11 client BDCraft 1.21 mod patches** — all cleanly tagged `both` vs `client` so server builds never pull client-only files.
- **Custom KubeJS Progression (`kubejs/`):**
  - 6-tier progression (**Tier 0 Primitive → Tier 5 Endgame & Capstone**) with two-way **Neo Vitae ↔ Tech** weaving.
  - **Option A Reusable Blueprint Seeds:** Dungeon & Cataclysm boss drops are forged once into reusable Blueprints (never consumed!) and scaled via crafting (1×) or **Create Sequenced Assembly** (2×).
  - **Actually Additions → Mekanism flow:** Atomic Reconstructor & Empowerer act as tactile stepping stones into Mekanism while competing ore-doublers, OP generators, and early wireless are disabled/gated.
  - **Smooth Raw Ore Curve:** `1.0×` Furnace → `1.2×` Millstone → `1.33×` Create Crush+Wash → `1.5×` Mek Enrichment → `2.0×` Mek Purification → `3.0×` Mek Injection → `4.5×` Mek Dissolution.
  - **Tier 5 Endgame Capstone:** *The ProgTech Singularity* uniting Antimatter, Divinus Orb of Vitae, Raid 3 bosses (*Ignis*, *The Leviathan*, *Maledictus*), MAX Silent Gear, and Create/Mekanism automation.
- **Custom Silent Gear Raid Materials (`kubejs/data/progtech/silentgear_materials/`):** Adds **Ancient Metal**, **Ignitium**, and **Cursium** on top of Silent Gear's built-in Brass, Steel, Osmium, Refined Glowstone, and Refined Obsidian.
- **8-Chapter Guided FTB Quests Book (`config/ftbquests/quests/`):**
  - Team-shared unlocks with **per-player item rewards** (`default_reward_team: false`).
  - Automatic team **FTB Chunks force-load unlocks** (`0 → 6 → 12 → 20 → 36`) via Tier Capstone quests.
  - Dedicated **Co-op Raid Board & Capstone** chapter for *"let's gear up and tackle this together!"* nights.

---

## Quick Start: Client (Prism Launcher)

### Option 1: Auto-Updating Starter Zip (Recommended!)
Build the lightweight one-time Prism starter zips locally (includes `packwiz-installer-bootstrap.jar`, the pre-launch auto-updater URL, tuned `options.txt` & `iris.properties`, and optionally your local `PureBDcraft` base zip):
```powershell
.\scripts\build-starter-zips.ps1
```
Send each player their matching starter zip once (`client-export/ProgTech-<ver>-32x-Performance-Starter.zip` or `64x-High-Starter.zip`) and drag-and-drop it into **Prism Launcher**.
- **32x auto-update URL:** `https://mikemoller.github.io/progtech/32x/pack.toml`
- **64x auto-update URL:** `https://mikemoller.github.io/progtech/64x/pack.toml`

Every time you edit a KubeJS recipe, quest, config, or mod and push to `main` (or run `.\scripts\release.ps1 0.1.1 "Short summary"`), GitHub Actions rebuilds both `32x` and `64x` endpoints automatically. Your friends receive only the changed files on next launch — their `PureBDcraft` base zip, keybinds, shader settings, and saves are never overwritten.

### Option 2: Manual Pre-Launch Setup on an Existing Instance
1. In Prism Launcher, create a **Minecraft 1.21.1 + NeoForge 21.1.268** instance with **Java 21** and **6–8 GB RAM**.
2. Drop `packwiz-installer-bootstrap.jar` into the instance's `.minecraft/` folder.
3. Under **Instance Settings → Custom Commands → Pre-launch command**, set:
   - **32x:** `"$INST_JAVA" -jar packwiz-installer-bootstrap.jar https://mikemoller.github.io/progtech/32x/pack.toml`
   - **64x:** `"$INST_JAVA" -jar packwiz-installer-bootstrap.jar https://mikemoller.github.io/progtech/64x/pack.toml`

---

## Quick Start: Dedicated Server

1. Install **Java 21** and **NeoForge `21.1.268`** server in your server folder.
2. Sync **server-side files only** (automatically skips Sodium, Iris, Colorwheel, Xaero's, AppleSkin, Mouse Tweaks, Athena, ImmediatelyFast, Entity Culling, Better Advanced Tooltips, shaders, and resource packs):
   ```powershell
   java -jar packwiz-installer-bootstrap.jar -g -s server https://mikemoller.github.io/progtech/32x/pack.toml
   ```
   *(Or run `packwiz serve` locally inside `G:\Games\ProgTech` and point the bootstrapper at `http://localhost:8080/pack.toml`.)*
3. Recommended `server.properties` & JVM flags:
   - **RAM:** `-Xms6G -Xmx8G`
   - `view-distance=8`
   - `simulation-distance=8`
4. In-game on first join:
   - All 3 players join **one shared FTB Team** (Inventory → FTB Teams icon).
   - **FTB Backups 3** runs automatically every 2 hours (keeps 8 snapshots).
   - Use `/spark profiler` if you ever want to inspect server TPS.

---

## Graphics, PureBDcraft & Hardware Presets

Because BDcraft does not allow third-party redistribution on Modrinth/CurseForge, each player downloads the base pack directly (which also lets the GTX 1060 player grab **32x** while stronger PCs grab **64x/128x**):
1. Download **PureBDcraft 1.21 r8** from [bdcraft.net](https://bdcraft.net/downloads/purebdcraft-minecraft/#dl-121) (*choose MC 1.21, not 26.x*).
2. Place it in `resourcepacks/` (or drop it directly into `G:\Games\ProgTech\resourcepacks\` and run `packwiz refresh` if sharing privately).
3. Order your Resource Packs in-game (top → bottom):
   1. All **11 bundled BDCraft mod patches** (Create 6, Mekanism, Mekanism Generators, Refined Storage, Actually Additions, CC: Tweaked, Patchouli, Curios, AppleSkin, Xaero's Minimap, JEI)
   2. `PureBDcraft 1.21 r8` (base at bottom)

| Setting | GTX 1060 6 GB + Ryzen 5 1500X | Stronger PCs |
|---|---|---|
| **Sphax Resolution** | `32x` *(do not use 64x on 6 GB VRAM)* | `64x` or `128x` |
| **Shader** | **MakeUp - Ultra Fast 9.6b** *(Performance preset, Shadows Low/Off, volumetrics off)* | **Complementary Reimagined r5.10** *(set `RP Support = Basic`!)* |
| **Render Distance** | `8` chunks | `12–16` chunks |
| **Simulation Distance** | `6–8` chunks | `8–12` chunks |
| **Entity Distance** | `50–75%` | `100%` |
| **Flywheel / Create** | Keep **ON** (`Colorwheel 1.3.2` handles Iris automatically) | Keep **ON** |

---

## First-Boot Playtest Checklist

1. **Startup & Mod Loading:** Confirm zero missing dependencies, KubeJS reloads cleanly (`/reload`), and EMI shows all Mekanism/Create/AA/Neo Vitae/ProgTech recipes.
2. **Visuals:** Place Create cogwheels + shafts with Iris shaders active and verify Colorwheel renders them properly with solid FPS.
3. **CC: Tweaked Compat:** Place a CC Computer next to a Create Stressometer (`CC:C Bridge 1.7.3`) and verify peripheral detection with `CC: Tweaked 1.122.0`.
4. **Progression Sanity:** Check in EMI that `metallurgic_infuser`, `steel_casing`, `advanced_control_circuit`, `controller`, `jetpack`, `angel_ring`, and `progtech:progtech_singularity` display our custom recipes and that disabled XU/AA machines (Crusher, Vertical Digger, Rainbow Generator, Laser Relays, Phantomfaces) are uncraftable.
5. **Quests:** Open FTB Quests, verify all 8 chapters load cleanly, and check that Tier 1→2 grants `+6` force-loaded chunks cleanly on a test world.
