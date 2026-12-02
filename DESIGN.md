# ProgTech — Modpack Design Document (1.21.1 NeoForge)

> **Pitch:** A lean, tactile tech-and-magitech modpack for 3 friends (and equally rewarding solo) built around visible logistics, modular Silent Gear tools, Lua computers, co-op boss raids, and a crisp 6-tier progression from hand-cranks to Fusion, Antimatter, and the ProgTech Singularity.

---

## 1. Core Design Pillars

1. **Visible Logistics & Tactile Feedback:** No invisible early pipes (`Pipez` excluded) and no early wireless shortcuts. Items travel visibly on **Create** belts/chain conveyors, through **Pretty Pipes** glass tubes, and along **Mekanism** Logistical Transporters; quarries build physical frames (**QuarryPlus**, **Ender Quarry**).
2. **Solo-Friendly & Co-op Rewarding:** Progression length comes from distinct, bite-sized engineering and adventure projects—never 3× grind multipliers. Within each tier, Tech, Magic (**Neo Vitae**), and Exploration/Combat (**Dungeons & Taverns**, **Cataclysm**, **Silent Gear**) can be progressed independently solo, converging at tier breakthroughs and *"let's gear up and raid this boss together!"* moments.
3. **Guided Mekanism Backbone, Catalyzed by Actually Additions:** **Mekanism** is the primary, rewarded tech spine (power, ore processing, chemistry, transport, jetpack, fission/fusion/SPS). **Actually Additions** (Atomic Reconstructor & Empowerer) provides tactile stepping-stone catalysts into Mekanism alongside fun side utilities (Farmer, Coffee Maker, Greenhouse Glass, Lamps).
4. **Reusable Blueprint Catalysts (Option A):** Boss and structure gate drops are **never consumed** after first discovery. Instead, they act as reusable catalyst molds in multi-mod automated recipes (Empowerer / Create Sequenced Assembly / Mekanism Infusing) so exploration unlocks the *seed* and factory engineering scales the *supply*.
5. **Lean & Hardware-Conscious:** Tuned to run cleanly for all 3 players, including a **GTX 1060 6 GB + Ryzen 5 1500X** client (32x Sphax PureBDcraft + MakeUp Ultra Fast + Colorwheel).

---

## 2. Reconciled Progression (Tier 0 → Tier 5 + Capstone)

| Tier | Ore & Processing | Logistics & Quarrying | Power & Tech Milestones | Tools (Silent Gear) | Magic (Neo Vitae) | Combat / Co-op Raid | Gate to Next Tier | Force-Loaded Chunks (Team) |
|---|---|---|---|---|---|---|---|---|
| **0: Primitive** | Furnace **1.0×**, Create Millstone **1.2×** | Create belts, chutes, funnels | Hand crank, waterwheel, basic Create | Wood, Flint, Stone, Copper | First Blood Altar, **Orb T1** (Weak) | Overworld / Dungeons & Taverns | **Andesite Alloy + Iron + Orb T1** | `0` (claims allowed) |
| **1: Mechanical** | Create Crushing + Washing **1.33×** (+ byproducts) | **Pretty Pipes** (visible glass pipes + T1–T2 modules), Create Drills | Brass age, Sequenced Assembly, AA **Atomic Reconstructor** (starter Coal Gen / Create Alternator) | Iron, Brass, start **Material Grader** | **Orb T2** (Apprentice), Blank/Reinforced Slates, early Sigils (Create-automated altar encouraged) | Early Dungeons & Nether prep | **Brass + Reconstructor Crystals + Orb T2** *(unlocks Mekanism Steel Casing & Infuser)* | `0` |
| **2: Basic Electric** | Mekanism Enrichment **1.5×** *(tuned raw ore)* | Mekanism Logistical Transporters & Fluid/Gas pipes, **QuarryPlus** (visible frame) | Mekanism Generators (Heat/Wind/Solar), **CC: Tweaked** computers & displays, **Create Crafts & Additions** | **Steel** Silent Gear, better grades | **Orb T3** (Magician), Imbued Slates, Well of Suffering + XU Cursed Earth | Nether exploration, gear up for first Cataclysm raid | **Advanced Circuit + Empowered Crystal + Orb T3 + Tier 2 Structure Catalyst (reusable)** | `6` |
| **3: Industrial & Magitech** | Mekanism Purification **2.0×** (Oxygen/Brine) | **Ender Quarry** (Speed III & World Hole still gated), XU Transfer Nodes, **Mining Turtles** | **AA Empowerer**, Mekanism **Jetpack**, CC:C Bridge dashboards | **Osmium** & Nether alloys, Starlight Charger | **Orb T4** (Master), Demonic Slates, Rituals | **Raid 1:** *Ancient Remnant* & *Netherite Monstrosity* | **Elite Circuit + Raid 1 Boss Catalyst (reusable) + Orb T4** | `12` |
| **4: Digital & Nuclear** | Mekanism Injection **3.0×** (Sulfuric Acid/HCl) | **Refined Storage 2** (Controller, Disks, Autocrafting, Local Wireless Grid), CC `RS Bridge` | **Mekanism Fission Reactor** (+ CC SCRAM safety scripts), Armored Jetpack, High-tier Factories | **Netherite**, **Refined Glowstone**, high grades | **Orb T5** (Archmage), Ethereal Slates, advanced Rituals | **Raid 2:** *The Harbinger* & *Ender Guardian* | **Ultimate Circuit + Raid 2 Boss Catalyst (reusable) + Orb T5** | `20` |
| **5: Endgame & Capstone** | Mekanism Dissolution **4.5×** (Full Chemical Chain) | **Digital Miner**, **Entangloporter**, RS2 Cross-Dim Network, **Quantum Quarry**, XU Wireless FE | **Fusion Reactor**, **SPS (Antimatter)**, **Angel Ring** (64 GP network), **MekaSuit** | **Refined Obsidian**, **Azure Electrum**, **MAX-grades** | **Orb T6** (Transcendent) | **Raid 3:** *Ignis*, *The Leviathan*, *Maledictus* | **Capstone Craft: ProgTech Singularity** (unites Antimatter, Orb T6, All Raid Catalysts, MAX Silent Gear Core, 5×/Create Composite) | `36` |

### Key Reconciliations Made Over Draft
- **Fixed Tier 1→2 Orb sync:** Entering Tier 2 (Steel Casing / Metallurgic Infuser) requires **Orb Tier 2** + Brass + AA Reconstructor Crystals (not Orb Tier 3). Orb Tier 3 gates Tier 2→3.
- **Fixed Tier 4 RS2 sync:** **Refined Storage 2** (Controller, Grid, Disks, Autocrafting, local Wireless) unlocks in **Tier 4** via Elite Circuit + Empowerer + Orb Tier 4/5—providing a cathartic mid/late-game relief beat before pipe spaghetti stresses CPU. Cross-dimensional wireless, Digital Miner, and Entangloporter remain **Tier 5** (Ultimate Circuit).
- **Fixed Raw Ore Processing Curve:** Modern Mekanism defaults to `1.33×` on raw ore in Enrichment (not `2×`). Create is capped at `1.2×` (Millstone) and `1.33×` (Crushing+Washing with secondary byproducts), and Mekanism raw-ore outputs are tuned via KubeJS so **every tier gives an unmistakable yield jump**: `1.0× → 1.2× → 1.33× → 1.5× → 2.0× → 3.0× → 4.5×`.
- **Per-Tier Force-Load Chunks:** FTB Chunks base force-load cap starts at `0` and scales automatically (`0 → 6 → 12 → 20 → 36`) via FTB Quests command rewards on each tier milestone.

---

## 3. Option A — Reusable Catalyst System ("Blueprint Seeds")

To prevent boring boss/dungeon grinding while keeping factory automation meaningful:
1. Defeating a Cataclysm boss or looting a milestone structure yields its **Boss/Structure Core** (reusable seed).
2. Using **KubeJS** (`damageIngredient` / `keepIngredient` / non-consumed catalyst recipes in Crafting, Create Sequenced Assembly, or AA Empowerer), the original Core is **never destroyed**.
3. Instead, each craft combines `1× Boss Core (kept)` + current-tier **Mekanism Alloys** + **Actually Additions Empowered Crystals** + **Neo Vitae Slates** → `1× Stabilized Tier Catalyst`.
4. **Result:** Solo players can craft small batches cleanly on demand, while scaling into Tier 4–5 rewards automating a slick Create/Pretty Pipes/AA/Mekanism replication line around the catalyst!

---

## 4. Curated Modlist & Side Split (1.21.1 NeoForge)

### Tech & Automation (`both`)
- **Create** (`6.0.10`) + **Create Crafts & Additions** (`1.7.2` — SU↔FE bridge, Alternator tuned so Mekanism Generators dominates mid/late power)
- **Mekanism** + **Mekanism Generators** (`10.7.19.85`)
- **Additional Enchanted Miner / QuarryPlus** (`v21.1.170` + **Scalable Cat's Force**)
- **Excessive Utilities** (`1.12.0-build.77` — gated heavily; Crusher & OP generators disabled/endgame-locked; keeps Angel Ring w/ 64 GP, Ender/Quantum Quarry, Transfer Nodes T3+, Cursed Earth, Magnum Torch, Watering Cans, Drums, Trash Cans, The Depths)
- **Actually Additions** (`1.3.26` + **Patchouli** — Atomic Reconstructor & Empowerer woven into T2–T4; Crusher, Vertical Digger, Laser Relays, Phantomfaces, Lens of the Miner disabled/gated)
- **CC: Tweaked** (`1.122.0` from Modrinth) + **Advanced Peripherals** (`0.7.62b`, not 0.8.2a alpha) + **CC:C Bridge** (`1.7.3`)

### Tools, Magic, Storage & RPG (`both`)
- **Silent Gear** + **Silent Lib** (custom materials via `kubejs/data/`: Brass, Steel, Osmium, Refined Glowstone, Refined Obsidian)
- **Pretty Pipes** (`1.22.1`)
- **Sophisticated Storage** + **Sophisticated Backpacks** + **Sophisticated Core**
- **Refined Storage 2** + **Refined Storage - Mekanism Integration**
- **Neo Vitae** (Blood Magic rewrite for 1.21.1)
- **Dungeons and Taverns** + **Lootr**
- **L_Ender's Cataclysm** (+ **Curios API**, **Lionfish API**)

### Glue, Quests & QoL
- **FTB Quests** + **FTB Chunks** + **FTB Teams** + **FTB Library** + **Architectury API** (`both`)
- **FTB Backups 3** (`both` / server backup schedule)
- **KubeJS** + **Rhino** (`both`)
- **Almost Unified** (`both`, Mekanism priority on `c:` tags)
- **Polymorph** (`both`)
- **Jade** (`both` — server-side required for accurate FE/LP/SU/inventory tooltips!)
- **EMI** + **JEI** (`both` — JEI runs headless under EMI to guarantee 100% mod recipe visibility)
- **Leaves Be Gone** + **Puzzles Lib** (`both` — fast, performance-friendly leaf decay with modded tree compat)
- **Client Sort** + **Cloth Config API** (`both` — middle-click & button inventory/container sorting, restock, and transfer; server-accelerated)
- **Enhanced Workbenches** (`both` — RedPower 2–style Project Table with persistent grid + 2 rows of internal storage, plus Crafting Station; EMI integrated)
- **spark** (`both`)
- **Xaero's Minimap** + **Xaero's World Map** (`client`)
- **AppleSkin**, **Mouse Tweaks**, **Athena** (`client`)

### Performance & Graphics
- **Lithium**, **FerriteCore**, **ModernFix** (`both`)
- **Sodium**, **Iris Shaders**, **Colorwheel** (`1.3.2`), **ImmediatelyFast**, **Entity Culling** (`client`)
- **Shaders (`client`):** Complementary Reimagined r5.10 (RP Support = Basic) for strong PCs; **MakeUp Ultra Fast 9.6** (Performance preset) for GTX 1060 6 GB + Ryzen 5 1500X.
- **Resource Packs (`client`, manual/official download):** PureBDcraft 1.21 r8 (32x on GTX 1060; 64x/128x on strong PCs) + community patches for Create 6 & Mekanism layered above base.

---

## 5. Hardware & Server Notes
- **Java 21** required for Minecraft 1.21.1 NeoForge (both client & server).
- **Dedicated Server:** 6–8 GB RAM, `view-distance=8`, `simulation-distance=8`, 1 shared FTB Team, FTB Backups every 2 hours.
- **GTX 1060 6 GB + Ryzen 5 1500X Preset:** Sphax 32x, MakeUp Ultra Fast 9.6 (Shadows Low/Off, volumetrics off), Render Distance 8, Simulation Distance 6–8, Entity Distance 50–75%, Flywheel enabled via Colorwheel 1.3.2.
