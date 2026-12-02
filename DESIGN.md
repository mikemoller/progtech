# ProgTech — Modpack Design Document (1.21.1 NeoForge)

> **Pitch:** A lean, multi-path tech-and-magitech modpack for 3 friends (and equally rewarding solo) built around fast early automation, stepwise ore processing up to 5× raw ore (~11× w/ Fortune III), modular Silent Gear tools, Lua computers, co-op boss raids, and a crisp 6-tier progression ending in **The ProgTech Singularity**.

---

## 1. Core Design Pillars

1. **Four Playstyle Paths (No Forced Bottlenecks):** Players can progress through Tiers 0–4 via **Classic Tech** (**Actually Additions** / **Ender IO** → **Mekanism**), **Mechanical Tech** (**Create** — 100% optional, rewarded with 2× Sequenced Assembly catalysts), **Magitech** (**Neo Vitae** — 100% optional until the Capstone, rewarded with 2× Magic catalyst yields), and **Explorer/Raider** (**Silent Gear** + **Dungeons & Taverns** + **Cataclysm**). All paths converge on the **Endgame Capstone**.
2. **Fast Early Automation, Deep Stepwise Ore Scaling:** Early electric crushing (**AA Crusher 1.5×**, **Ender IO SAG Mill 1.8×+**) and **Pretty Pipes / Ender IO Conduits** unlock right away in Tier 1, classic **2.0× ore doubling** arrives cleanly at **Tier 2 (Mekanism Enrichment Chamber)**, and Mekanism scales stepwise up to **5.0× Dissolution** (~11× per ore block with Fortune III).
3. **Reusable Blueprint Catalysts (Option A):** Nether exploration and Cataclysm boss drops are **never consumed** after first discovery. They act as reusable Blueprint seeds for multi-path catalyst crafting (1× via AA or Ender IO; **2× bonus** via Create Sequenced Assembly or Neo Vitae Blood Orbs), so exploration unlocks the *seed* and factory engineering scales the *supply*.
4. **Visible Logistics & Physical Quarries:** `Pipez` and early wireless shortcuts stay excluded; items move through **Pretty Pipes** glass tubes, **Ender IO Conduits**, **Create** belts, and **Mekanism** transporters before **Refined Storage 2** unlocks in Tier 4.
5. **Lean & Hardware-Conscious:** Tuned to run cleanly for all 3 players, including a **GTX 1060 6 GB + Ryzen 5 1500X** client (32x Sphax PureBDcraft + MakeUp Ultra Fast + Colorwheel).

---

## 2. Reconciled Progression (Tier 0 → Tier 5 + Capstone)

| Tier | Raw Ore Yield | Logistics & Quarrying | Tech & Optional Paths | Tools (Silent Gear) | Combat / Co-op Raid | Gate to Next Tier | Force-Loaded Chunks (Team) |
|---|---|---|---|---|---|---|---|
| **0: Primitive** | Furnace **1.0×**, Create Millstone **1.2×** *(opt.)* | Belts/chutes *(opt.)*, hoppers | Silent Gear basics + optional Create & Neo Vitae starters | Wood, Flint, Stone, Copper | Overworld / Dungeons & Taverns | **Iron + Redstone + Silent Gear** | `0` (claims allowed) |
| **1: Early Automation** | Create Crush+Wash **1.33×** *(opt.)*<br>**AA Crusher 1.5×**<br>**Ender IO SAG Mill 1.8×+** | **Pretty Pipes**, **Ender IO Conduits**, Create *(opt.)* | Choose any path: **AA** (Reconstructor + Crusher), **Ender IO** (Stirling + SAG Mill + Alloy Smelter), **Create** (Brass, opt.), or **Neo Vitae** (Orb T2, opt.) | Iron, Brass, **Material Grader** | Early Dungeons & Nether prep | **Any 1 of 4 Paths** *(unlocks Mekanism Infuser & Steel Casing)* | `0` |
| **2: Basic Electric** | **Mekanism Enrichment 2.0×** *(classic ore doubling!)* | Mekanism Transporters, **QuarryPlus** (visible frame) | Mekanism Generators (Heat/Wind/Solar), **CC: Tweaked** computers, AA Empowerer *(opt.)*, Neo Vitae Orb T3 *(opt.)* | **Steel** Silent Gear, better grades | Nether Fortress & Ancient Debris *(first Reusable Blueprint)* | **Nether Flux Blueprint** → **Advanced Circuit** | `6` |
| **3: Industrial & Magitech** | **Mekanism Purification 3.0×** (Oxygen) | **Ender Quarry**, XU Transfer Nodes, **Mining Turtles** | Mekanism **Jetpack**, CC:C Bridge dashboards, Ender IO Vibrant/Octadic, Neo Vitae Orb T4 *(opt.)* | **Osmium** & Nether alloys, Starlight Charger | **Raid 1:** *Ancient Remnant* & *Netherite Monstrosity* | **Raid 1 Blueprint** → **Elite Circuit** | `12` |
| **4: Digital & Nuclear** | **Mekanism Injection 4.0×** (Brine / HCl) | **Refined Storage 2** (Controller, Disks, Autocrafting, Local Wireless), CC `RS Bridge` | **Mekanism Fission Reactor** (+ CC SCRAM safety scripts), Armored Jetpack, High-tier Factories, Neo Vitae Orb T5 *(opt.)* | **Netherite**, **Refined Glowstone**, high grades | **Raid 2:** *The Harbinger* & *Ender Guardian* | **Raid 2 Blueprint** → **Ultimate Circuit** | `20` |
| **5: Endgame & Capstone** | **Mekanism Dissolution 5.0×** *(~11× w/ Fortune III!)* | **Digital Miner**, **Entangloporter**, RS2 Cross-Dim Network, **Quantum Quarry**, XU Wireless FE | **Fusion Reactor**, **SPS (Antimatter)**, **Angel Ring** (64 GP), **MekaSuit**, **Orb T6** (Capstone bridge) | **Refined Obsidian**, **Azure Electrum**, **MAX-grades** | **Raid 3:** *Ignis*, *The Leviathan*, *Maledictus* | **Capstone Craft: ProgTech Singularity** *(unites Mekanism, Create, AA, Ender IO, Neo Vitae, and all 3 Raid Titans)* | `36` |

### Key Reconciliations
- **Multi-Path Tier 1 → Tier 2:** **Metallurgic Infuser** and **Steel Casing** have 4 alternate recipes (Actually Additions, Ender IO, Create, or Neo Vitae). Neither Create nor Blood Magic blocks early tech progression.
- **Fast 2× Ore Doubling & Stepwise Curve:** **AA Crusher (1.5×)** and **Ender IO SAG Mill (1.8×+)** provide immediate Tier 1 automation; **Mekanism Enrichment** gives true **2.0×** at Tier 2; upper tiers step cleanly through **3.0× → 4.0× → 5.0×** raw ore (stacking with Fortune III's ~2.2× raw ore per block for up to ~11×!).
- **Multi-Path Reusable Catalysts (Option A):** Exploration & Boss Blueprints are never consumed. Craft **1×** catalysts via AA or Ender IO, or earn a **2× yield bonus** via **Create Sequenced Assembly** or **Neo Vitae Blood Orbs**.
- **Per-Tier Force-Load Chunks:** FTB Chunks base force-load cap starts at `0` and scales automatically (`0 → 6 → 12 → 20 → 36`) via FTB Quests team rewards.

---

## 3. Option A — Reusable Catalyst System ("Blueprint Seeds")

To prevent boring boss/dungeon grinding while keeping exploration and factory automation meaningful:
1. Looting the Nether (Blaze Rods + Netherite Scrap) or defeating a Cataclysm raid boss unlocks a reusable **Blueprint Seed**.
2. Using **KubeJS** (`keepIngredient` / `keepHeldItem`), the Blueprint is **never destroyed**.
3. Each craft combines `1× Blueprint (kept)` + current-tier **Mekanism Alloys** + your chosen path's components (**Actually Additions** or **Ender IO** for `1×`, or **Create Sequenced Assembly** / **Neo Vitae** for a **`2×` bonus**).

---

## 4. Curated Modlist & Side Split (1.21.1 NeoForge)

### Tech & Automation (`both`)
- **Ender IO** (`8.2.14-beta` — classic single-block early tech: Stirling Generator, SAG Mill 1.8×+, Alloy Smelter, Capacitors, Conduits)
- **Actually Additions** (`1.3.26` + **Patchouli** — Atomic Reconstructor, Crusher 1.5×, Powered Furnace, Empowerer, Farmer, Coffee Maker; quarry/wireless/oil-power disabled)
- **Mekanism** + **Mekanism Generators** (`10.7.19.85` — primary mid/late tech spine: 2×/3×/4×/5× ore chain, chemistry, jetpacks, Fission, Fusion, Antimatter SPS)
- **Create** (`6.0.10`) + **Create Crafts & Additions** (`1.7.2` — 100% optional mechanical path + 2× Sequenced Assembly catalyst bonus; Alternator tuned so Mekanism Generators dominates mid/late power)
- **Additional Enchanted Miner / QuarryPlus** (`v21.1.170` + **Scalable Cat's Force**)
- **Excessive Utilities** (`1.12.0-build.77` — gated heavily; Crusher & OP generators disabled; keeps Angel Ring w/ 64 GP, Ender/Quantum Quarry, Transfer Nodes T3+, Cursed Earth, Magnum Torch, Watering Cans, Drums, Trash Cans)
- **CC: Tweaked** (`1.122.0`) + **Advanced Peripherals** (`0.7.62b`) + **CC:C Bridge** (`1.7.3`)

### Tools, Magic, Storage & RPG (`both`)
- **Silent Gear** + **Silent Lib** (custom materials via `kubejs/data/`: Ancient Metal, Ignitium, Cursium alongside Brass, Steel, Osmium, Refined Glowstone, Refined Obsidian)
- **Pretty Pipes** (`1.22.1`)
- **Sophisticated Storage** + **Sophisticated Backpacks** + **Sophisticated Core**
- **Refined Storage 2** + **Refined Storage - Mekanism Integration**
- **Neo Vitae** (Blood Magic rewrite for 1.21.1 — optional alternate path with 2× catalyst bonuses; unites at Endgame Capstone)
- **Dungeons and Taverns** + **Lootr**
- **L_Ender's Cataclysm** (+ **Curios API**, **Lionfish API**, **GeckoLib**)

### Glue, Quests & QoL
- **FTB Quests** + **FTB Chunks** + **FTB Teams** + **FTB Library** + **FTB XMod Compat** + **Architectury API** (`both`)
- **FTB Backups 3** (`both` / server backup schedule)
- **KubeJS** + **Rhino** (`both`)
- **Almost Unified** (`both`, Mekanism priority on `c:` tags)
- **Polymorph** (`both`)
- **Jade** (`both` — server-side required for accurate FE/LP/SU/inventory tooltips)
- **EMI** + **JEI** (`both` — JEI runs alongside EMI for complete mod recipe visibility)
- **Leaves Be Gone** + **Puzzles Lib**, **Client Sort** + **Cloth Config API**, **Enhanced Workbenches**, **spark** (`both`)
- **Xaero's Minimap**, **Xaero's World Map**, **AppleSkin**, **Mouse Tweaks**, **Athena**, **Better Advanced Tooltips** (`client`)

### Performance & Graphics
- **Lithium**, **FerriteCore**, **ModernFix** (`both`)
- **Sodium**, **Iris Shaders**, **Colorwheel** (`1.3.2`), **ImmediatelyFast**, **Entity Culling** (`client`)
- **Shaders (`client`):** Complementary Reimagined r5.10 (RP Support = Basic) for strong PCs; **MakeUp Ultra Fast 9.6b** (Performance preset) for GTX 1060 6 GB + Ryzen 5 1500X.
- **Resource Packs (`client`, manual/official download):** PureBDcraft 1.21 r8 (32x on GTX 1060; 64x/128x on strong PCs).

---

## 5. Hardware & Server Notes
- **Java 21** required for Minecraft 1.21.1 NeoForge (both client & server).
- **Dedicated Server:** 6–8 GB RAM, `view-distance=8`, `simulation-distance=8`, 1 shared FTB Team, FTB Backups every 2 hours.
- **GTX 1060 6 GB + Ryzen 5 1500X Preset:** Sphax 32x, MakeUp Ultra Fast 9.6b (Shadows Low/Off, volumetrics off), Render Distance 8, Simulation Distance 6–8, Entity Distance 50–75%, Flywheel enabled via Colorwheel 1.3.2.
