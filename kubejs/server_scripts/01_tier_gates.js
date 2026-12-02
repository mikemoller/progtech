// ProgTech Server Script 01: Multi-Path Tier Gates, Reusable Blueprints & Catalysts, and Capstone
// Verified against 1.21.1 NeoForge mod JARs (Create 6.0.10, Ender IO 8.2.14-beta, Mekanism 10.7.19.85,
// AA 1.3.26, Neo Vitae 1.1.54, RS2 2.0.9, Cataclysm 3.33, QuarryPlus 21.1.170, CC 1.122.0)
//
// Design philosophy:
// - 4 Playstyle Paths (Classic Tech: AA/Ender IO -> Mekanism | Create Mechanical | Neo Vitae Magic | Raider/Explorer)
// - Create and Neo Vitae are 100% optional through Tiers 0-4 (each offers alternate tier recipes & 2x catalyst yields)
// - Reusable Exploration & Boss Blueprints gate Tiers 3, 4, and 5 so raiding stays central
// - All paths unite in Tier 5 for the Endgame Capstone: The ProgTech Singularity

ServerEvents.recipes(event => {
  // =========================================================================
  // 1. NEO VITAE ORB T6 CAPSTONE BRIDGE (ORBS T1-T5 STAY STOCK / SOLO-FRIENDLY)
  // =========================================================================
  // Magic players can progress Neo Vitae Orbs T1-T5 independently without tech bottlenecks.
  // Only Orb T6 (Divinus / Transcendent) bridges into Antimatter for the Endgame Capstone.
  event.remove({ id: 'neovitae:ara_vitae/transcendent_blood_orb' })
  event.custom({
    type: 'neovitae:ara_vitae_recipe',
    bloodNeeded: 150000,
    craftSpeed: 100,
    drainSpeed: 80,
    input: { item: 'mekanism:pellet_antimatter' },
    minTier: 5,
    output: { count: 1, id: 'neovitae:blood_orb_transcendent' }
  }).id('progtech:ara_vitae/transcendent_blood_orb')

  // =========================================================================
  // 2. TIER 1 -> TIER 2 GATE: CHOOSE YOUR PATH INTO MEKANISM (2.0x ORE DOUBLING)
  // =========================================================================
  // 4 alternate recipes for Metallurgic Infuser & Steel Casing:
  //   - Actually Additions (fast early crystals)
  //   - Ender IO (classic Void Chassis + Conductive Alloy)
  //   - Create (optional Mechanical / Brass path)
  //   - Neo Vitae (optional Blood Magic path)
  event.remove({ id: 'mekanism:metallurgic_infuser' })

  // Path 1A: Actually Additions
  event.shaped('mekanism:metallurgic_infuser', [
    'IRI',
    'OFO',
    'IEI'
  ], {
    I: '#c:ingots/iron',
    R: 'actuallyadditions:restonia_crystal',
    O: '#c:ingots/osmium',
    F: 'minecraft:furnace',
    E: 'actuallyadditions:enori_crystal'
  }).id('progtech:tier2/metallurgic_infuser_aa')

  // Path 1B: Ender IO
  event.shaped('mekanism:metallurgic_infuser', [
    'ICI',
    'OFO',
    'BVB'
  ], {
    I: '#c:ingots/iron',
    C: 'enderio:conductive_alloy_ingot',
    O: '#c:ingots/osmium',
    F: 'minecraft:furnace',
    B: 'enderio:basic_capacitor',
    V: 'enderio:void_chassis'
  }).id('progtech:tier2/metallurgic_infuser_eio')

  // Path 2: Create (Optional)
  event.shaped('mekanism:metallurgic_infuser', [
    'ABA',
    'OFO',
    'ABA'
  ], {
    A: 'create:andesite_alloy',
    B: '#c:ingots/brass',
    O: '#c:ingots/osmium',
    F: 'minecraft:furnace'
  }).id('progtech:tier2/metallurgic_infuser_create')

  // Path 3: Neo Vitae (Optional)
  event.shaped('mekanism:metallurgic_infuser', [
    'ISI',
    'OFO',
    'IKI'
  ], {
    I: '#c:ingots/iron',
    S: 'neovitae:tabula_rasa',
    O: '#c:ingots/osmium',
    F: 'minecraft:furnace',
    K: 'neovitae:blood_orb_apprentice'
  }).keepIngredient('neovitae:blood_orb_apprentice').id('progtech:tier2/metallurgic_infuser_magic')

  event.remove({ id: 'mekanism:steel_casing' })

  // Path 1A: Actually Additions
  event.shaped('mekanism:steel_casing', [
    'SGE',
    'GOG',
    'EGS'
  ], {
    S: '#c:ingots/steel',
    G: '#c:glass_blocks',
    E: 'actuallyadditions:enori_crystal',
    O: '#c:ingots/osmium'
  }).id('progtech:tier2/steel_casing_aa')

  // Path 1B: Ender IO
  event.shaped('mekanism:steel_casing', [
    'SOS',
    'CVC',
    'SOS'
  ], {
    S: '#c:ingots/steel',
    O: '#c:ingots/osmium',
    C: 'enderio:conductive_alloy_ingot',
    V: 'enderio:void_chassis'
  }).id('progtech:tier2/steel_casing_eio')

  // Path 2: Create (Optional)
  event.shaped('mekanism:steel_casing', [
    'SBS',
    'ACA',
    'SBS'
  ], {
    S: '#c:ingots/steel',
    B: '#c:ingots/brass',
    A: 'create:andesite_casing',
    C: '#c:ingots/osmium'
  }).id('progtech:tier2/steel_casing_create')

  // Path 3: Neo Vitae (Optional)
  event.shaped('mekanism:steel_casing', [
    'SRS',
    'BOB',
    'SKS'
  ], {
    S: '#c:ingots/steel',
    R: 'neovitae:tabula_rasa',
    B: '#c:glass_blocks',
    O: '#c:ingots/osmium',
    K: 'neovitae:blood_orb_apprentice'
  }).keepIngredient('neovitae:blood_orb_apprentice').id('progtech:tier2/steel_casing_magic')

  // =========================================================================
  // 3. OPTION A: REUSABLE BLUEPRINT SEEDS & MULTI-PATH CATALYST REPLICATION
  // =========================================================================
  // --- Tier 2 -> 3: Nether Flux Blueprint (Nether Fortress + Ancient Debris) ---
  event.shaped('progtech:nether_structure_blueprint', [
    'BQS',
    'QCQ',
    'SQB'
  ], {
    B: 'minecraft:blaze_rod',
    Q: 'minecraft:netherite_scrap',
    S: '#c:ingots/steel',
    C: 'mekanism:basic_control_circuit'
  }).id('progtech:blueprint/nether_flux')

  // Stabilized Advanced Catalyst: AA Tech Path (1x, blueprint kept)
  event.shaped('progtech:stabilized_advanced_catalyst', [
    'ABA',
    'DCD',
    'ASA'
  ], {
    A: 'mekanism:alloy_infused',
    B: 'progtech:nether_structure_blueprint',
    D: 'actuallyadditions:diamatine_crystal',
    C: 'actuallyadditions:restonia_crystal',
    S: '#c:ingots/steel'
  }).keepIngredient('progtech:nether_structure_blueprint').id('progtech:catalyst/advanced_aa')

  // Stabilized Advanced Catalyst: Ender IO Tech Path (1x, blueprint kept)
  event.shaped('progtech:stabilized_advanced_catalyst', [
    'ABA',
    'ECE',
    'ADA'
  ], {
    A: 'mekanism:alloy_infused',
    B: 'progtech:nether_structure_blueprint',
    E: 'enderio:energetic_alloy_ingot',
    C: 'enderio:double_layer_capacitor',
    D: '#c:ingots/steel'
  }).keepIngredient('progtech:nether_structure_blueprint').id('progtech:catalyst/advanced_eio')

  // Stabilized Advanced Catalyst: Neo Vitae Magic Bonus (2x output, blueprint & orb kept!)
  event.shaped('2x progtech:stabilized_advanced_catalyst', [
    'ABA',
    'TCT',
    'AOA'
  ], {
    A: 'mekanism:alloy_infused',
    B: 'progtech:nether_structure_blueprint',
    T: 'neovitae:tabula_robur',
    C: 'mekanism:basic_control_circuit',
    O: 'neovitae:blood_orb_magician'
  }).keepIngredient('progtech:nether_structure_blueprint').keepIngredient('neovitae:blood_orb_magician').id('progtech:catalyst/advanced_magic')

  // Stabilized Advanced Catalyst: Create Sequenced Assembly Bonus (2x output, blueprint kept!)
  event.custom({
    type: 'create:sequenced_assembly',
    ingredient: { item: 'create:brass_sheet' },
    loops: 2,
    results: [{ count: 2, id: 'progtech:stabilized_advanced_catalyst' }],
    sequence: [
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'create:brass_sheet' },
          { item: 'mekanism:alloy_infused' }
        ],
        results: [{ id: 'create:brass_sheet' }]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'create:brass_sheet' },
          { item: 'create:precision_mechanism' }
        ],
        results: [{ id: 'create:brass_sheet' }]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'create:brass_sheet' },
          { item: 'progtech:nether_structure_blueprint' }
        ],
        keepHeldItem: true,
        results: [{ id: 'create:brass_sheet' }]
      },
      {
        type: 'create:pressing',
        ingredients: [{ item: 'create:brass_sheet' }],
        results: [{ id: 'create:brass_sheet' }]
      }
    ],
    transitional_item: { id: 'create:brass_sheet' }
  }).id('progtech:catalyst/advanced_assembly')

  // --- Tier 3 -> 4: Raid 1 Blueprint (Ancient Remnant OR Netherite Monstrosity) ---
  event.shaped('progtech:raid_1_blueprint', [
    'ARA',
    'BCB',
    'ARA'
  ], {
    A: 'mekanism:alloy_reinforced',
    R: 'cataclysm:remnant_skull',
    B: 'cataclysm:ancient_metal_ingot',
    C: 'mekanism:advanced_control_circuit'
  }).id('progtech:blueprint/raid_1_remnant')

  event.shaped('progtech:raid_1_blueprint', [
    'ARA',
    'BCB',
    'ARA'
  ], {
    A: 'mekanism:alloy_reinforced',
    R: 'cataclysm:monstrous_horn',
    B: 'cataclysm:lava_power_cell',
    C: 'mekanism:advanced_control_circuit'
  }).id('progtech:blueprint/raid_1_monstrosity')

  // Stabilized Elite Catalyst: AA Tech Path (1x, blueprint kept)
  event.shaped('progtech:stabilized_elite_catalyst', [
    'RBR',
    'ECE',
    'RPR'
  ], {
    R: 'mekanism:alloy_reinforced',
    B: 'progtech:raid_1_blueprint',
    E: 'actuallyadditions:empowered_diamatine_crystal',
    C: 'actuallyadditions:empowered_restonia_crystal',
    P: 'actuallyadditions:empowered_palis_crystal'
  }).keepIngredient('progtech:raid_1_blueprint').id('progtech:catalyst/elite_aa')

  // Stabilized Elite Catalyst: Ender IO Tech Path (1x, blueprint kept)
  event.shaped('progtech:stabilized_elite_catalyst', [
    'RBR',
    'VCV',
    'RDR'
  ], {
    R: 'mekanism:alloy_reinforced',
    B: 'progtech:raid_1_blueprint',
    V: 'enderio:vibrant_alloy_ingot',
    C: 'enderio:octadic_capacitor',
    D: 'enderio:dark_steel_ingot'
  }).keepIngredient('progtech:raid_1_blueprint').id('progtech:catalyst/elite_eio')

  // Stabilized Elite Catalyst: Neo Vitae Magic Bonus (2x output, blueprint & orb kept!)
  event.shaped('2x progtech:stabilized_elite_catalyst', [
    'RBR',
    'TCT',
    'ROR'
  ], {
    R: 'mekanism:alloy_reinforced',
    B: 'progtech:raid_1_blueprint',
    T: 'neovitae:tabula_animata',
    C: 'mekanism:advanced_control_circuit',
    O: 'neovitae:blood_orb_master'
  }).keepIngredient('progtech:raid_1_blueprint').keepIngredient('neovitae:blood_orb_master').id('progtech:catalyst/elite_magic')

  // Stabilized Elite Catalyst: Create Sequenced Assembly Bonus (2x output, blueprint kept!)
  event.custom({
    type: 'create:sequenced_assembly',
    ingredient: { item: 'create:brass_sheet' },
    loops: 2,
    results: [{ count: 2, id: 'progtech:stabilized_elite_catalyst' }],
    sequence: [
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'create:brass_sheet' },
          { item: 'mekanism:alloy_reinforced' }
        ],
        results: [{ id: 'create:brass_sheet' }]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'create:brass_sheet' },
          { item: 'create:precision_mechanism' }
        ],
        results: [{ id: 'create:brass_sheet' }]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'create:brass_sheet' },
          { item: 'progtech:raid_1_blueprint' }
        ],
        keepHeldItem: true,
        results: [{ id: 'create:brass_sheet' }]
      },
      {
        type: 'create:pressing',
        ingredients: [{ item: 'create:brass_sheet' }],
        results: [{ id: 'create:brass_sheet' }]
      }
    ],
    transitional_item: { id: 'create:brass_sheet' }
  }).id('progtech:catalyst/elite_assembly')

  // --- Tier 4 -> 5: Raid 2 Blueprint (The Harbinger OR Ender Guardian) ---
  event.shaped('progtech:raid_2_blueprint', [
    'AEA',
    'WCW',
    'AEA'
  ], {
    A: 'mekanism:alloy_atomic',
    E: 'mekanism:elite_control_circuit',
    W: 'cataclysm:witherite_block',
    C: 'mekanism:teleportation_core'
  }).id('progtech:blueprint/raid_2_harbinger')

  event.shaped('progtech:raid_2_blueprint', [
    'AEA',
    'WCW',
    'AEA'
  ], {
    A: 'mekanism:alloy_atomic',
    E: 'mekanism:elite_control_circuit',
    W: 'cataclysm:gauntlet_of_guard',
    C: 'mekanism:teleportation_core'
  }).id('progtech:blueprint/raid_2_guardian')

  // Stabilized Ultimate Catalyst: AA Tech Path (1x, blueprint kept)
  event.shaped('progtech:stabilized_ultimate_catalyst', [
    'ABA',
    'ECE',
    'AVA'
  ], {
    A: 'mekanism:alloy_atomic',
    B: 'progtech:raid_2_blueprint',
    E: 'actuallyadditions:empowered_emeradic_crystal',
    C: 'mekanism:elite_control_circuit',
    V: 'actuallyadditions:empowered_void_crystal'
  }).keepIngredient('progtech:raid_2_blueprint').id('progtech:catalyst/ultimate_aa')

  // Stabilized Ultimate Catalyst: Ender IO Tech Path (1x, blueprint kept)
  event.shaped('progtech:stabilized_ultimate_catalyst', [
    'ABA',
    'ECE',
    'AVA'
  ], {
    A: 'mekanism:alloy_atomic',
    B: 'progtech:raid_2_blueprint',
    E: 'enderio:end_steel_ingot',
    C: 'enderio:octadic_capacitor',
    V: 'enderio:vibrant_crystal'
  }).keepIngredient('progtech:raid_2_blueprint').id('progtech:catalyst/ultimate_eio')

  // Stabilized Ultimate Catalyst: Neo Vitae Magic Bonus (2x output, blueprint & orb kept!)
  event.shaped('2x progtech:stabilized_ultimate_catalyst', [
    'ABA',
    'TCT',
    'AOA'
  ], {
    A: 'mekanism:alloy_atomic',
    B: 'progtech:raid_2_blueprint',
    T: 'neovitae:tabula_spiritus',
    C: 'mekanism:elite_control_circuit',
    O: 'neovitae:blood_orb_archmage'
  }).keepIngredient('progtech:raid_2_blueprint').keepIngredient('neovitae:blood_orb_archmage').id('progtech:catalyst/ultimate_magic')

  // Stabilized Ultimate Catalyst: Create Sequenced Assembly Bonus (2x output, blueprint kept!)
  event.custom({
    type: 'create:sequenced_assembly',
    ingredient: { item: 'create:sturdy_sheet' },
    loops: 2,
    results: [{ count: 2, id: 'progtech:stabilized_ultimate_catalyst' }],
    sequence: [
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'create:sturdy_sheet' },
          { item: 'mekanism:alloy_atomic' }
        ],
        results: [{ id: 'create:sturdy_sheet' }]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'create:sturdy_sheet' },
          { item: 'create:precision_mechanism' }
        ],
        results: [{ id: 'create:sturdy_sheet' }]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'create:sturdy_sheet' },
          { item: 'progtech:raid_2_blueprint' }
        ],
        keepHeldItem: true,
        results: [{ id: 'create:sturdy_sheet' }]
      },
      {
        type: 'create:pressing',
        ingredients: [{ item: 'create:sturdy_sheet' }],
        results: [{ id: 'create:sturdy_sheet' }]
      }
    ],
    transitional_item: { id: 'create:sturdy_sheet' }
  }).id('progtech:catalyst/ultimate_assembly')

  // =========================================================================
  // 4. MEKANISM CONTROL CIRCUIT GATES (BLUEPRINT-DRIVEN, PATH-AGNOSTIC)
  // =========================================================================
  event.remove({ id: 'mekanism:control_circuit/advanced' })
  event.shaped('mekanism:advanced_control_circuit', [
    'AKA',
    'ACA',
    'AAA'
  ], {
    A: 'mekanism:alloy_infused',
    K: 'progtech:stabilized_advanced_catalyst',
    C: 'mekanism:basic_control_circuit'
  }).id('progtech:circuits/advanced')

  event.remove({ id: 'mekanism:control_circuit/elite' })
  event.shaped('mekanism:elite_control_circuit', [
    'RKR',
    'RCR',
    'RRR'
  ], {
    R: 'mekanism:alloy_reinforced',
    K: 'progtech:stabilized_elite_catalyst',
    C: 'mekanism:advanced_control_circuit'
  }).id('progtech:circuits/elite')

  event.remove({ id: 'mekanism:control_circuit/ultimate' })
  event.shaped('mekanism:ultimate_control_circuit', [
    'AKA',
    'ACA',
    'AAA'
  ], {
    A: 'mekanism:alloy_atomic',
    K: 'progtech:stabilized_ultimate_catalyst',
    C: 'mekanism:elite_control_circuit'
  }).id('progtech:circuits/ultimate')

  // =========================================================================
  // 5. QUARRY, FLIGHT, COMPUTERS & REFINED STORAGE 2 GATES (PATH-AGNOSTIC)
  // =========================================================================
  // QuarryPlus (Tier 2): Steel + Basic Control Circuit + Diamond Pickaxe + Steel Casing
  event.remove({ id: 'quarryplus:quarry' })
  event.shaped('quarryplus:quarry', [
    'SCS',
    'RDR',
    'SMS'
  ], {
    S: '#c:ingots/steel',
    C: 'mekanism:basic_control_circuit',
    R: 'minecraft:redstone_block',
    D: 'minecraft:diamond_pickaxe',
    M: 'mekanism:steel_casing'
  }).id('progtech:tier2/quarryplus')

  // Chunk Destroyer (Tier 5): Ultimate Circuit + Ultimate Catalyst + QuarryPlus
  event.remove({ id: 'quarryplus:adv_quarry' })
  event.shaped('quarryplus:adv_quarry', [
    'UKU',
    'QAQ',
    'UAU'
  ], {
    U: 'mekanism:ultimate_control_circuit',
    K: 'progtech:stabilized_ultimate_catalyst',
    Q: 'quarryplus:quarry',
    A: 'mekanism:alloy_atomic'
  }).id('progtech:tier5/chunk_destroyer')

  // CC: Tweaked Computers (Tier 2) & Mining Turtles (Tier 3/4)
  event.remove({ id: 'computercraft:computer_normal' })
  event.shaped('computercraft:computer_normal', [
    'SRS',
    'SCS',
    'SGS'
  ], {
    S: '#c:ingots/steel',
    R: 'minecraft:redstone',
    C: 'mekanism:basic_control_circuit',
    G: '#c:glass_panes'
  }).id('progtech:tier2/cc_computer')

  event.remove({ id: 'computercraft:turtle_normal' })
  event.shaped('computercraft:turtle_normal', [
    'ASA',
    'CKC',
    'AMA'
  ], {
    A: 'mekanism:advanced_control_circuit',
    S: '#c:ingots/steel',
    C: 'computercraft:computer_normal',
    K: 'progtech:stabilized_advanced_catalyst',
    M: '#c:chests/wooden'
  }).id('progtech:tier3/cc_turtle')

  event.remove({ id: 'computercraft:turtle_advanced' })
  event.shaped('computercraft:turtle_advanced', [
    'GEG',
    'CKC',
    'GMG'
  ], {
    G: '#c:ingots/gold',
    E: 'mekanism:elite_control_circuit',
    C: 'computercraft:computer_advanced',
    K: 'progtech:stabilized_elite_catalyst',
    M: '#c:chests/wooden'
  }).id('progtech:tier4/cc_turtle_advanced')

  // Mekanism Jetpack (Tier 3)
  event.remove({ id: 'mekanism:jetpack' })
  event.shaped('mekanism:jetpack', [
    'SCS',
    'ATA',
    ' K '
  ], {
    S: '#c:ingots/steel',
    C: 'mekanism:advanced_control_circuit',
    A: 'mekanism:alloy_infused',
    T: 'mekanism:basic_chemical_tank',
    K: 'progtech:stabilized_advanced_catalyst'
  }).id('progtech:tier3/jetpack')

  // Refined Storage 2 Core (Tier 4 — cathartic digital storage & local wireless)
  event.remove({ id: 'refinedstorage:controller' })
  event.shaped('refinedstorage:controller', [
    'ERE',
    'KMK',
    'ERE'
  ], {
    E: 'mekanism:elite_control_circuit',
    R: 'mekanism:alloy_reinforced',
    K: 'progtech:stabilized_elite_catalyst',
    M: 'refinedstorage:machine_casing'
  }).id('progtech:tier4/rs2_controller')

  event.remove({ id: 'refinedstorage:wireless_transmitter' })
  event.shaped('refinedstorage:wireless_transmitter', [
    ' R ',
    'EME',
    ' K '
  ], {
    R: 'mekanism:alloy_reinforced',
    E: 'mekanism:elite_control_circuit',
    M: 'refinedstorage:machine_casing',
    K: 'progtech:stabilized_elite_catalyst'
  }).id('progtech:tier4/rs2_wireless_transmitter')

  // RS2 Cross-Dimensional Network (Tier 5)
  event.remove({ id: 'refinedstorage:network_transmitter' })
  event.shaped('refinedstorage:network_transmitter', [
    'UKU',
    'TMT',
    'UAU'
  ], {
    U: 'mekanism:ultimate_control_circuit',
    K: 'progtech:stabilized_ultimate_catalyst',
    T: 'mekanism:teleportation_core',
    M: 'refinedstorage:machine_casing',
    A: 'mekanism:alloy_atomic'
  }).id('progtech:tier5/rs2_network_transmitter')

  event.remove({ id: 'refinedstorage:network_receiver' })
  event.shaped('refinedstorage:network_receiver', [
    'UAU',
    'TMT',
    'UKU'
  ], {
    U: 'mekanism:ultimate_control_circuit',
    K: 'progtech:stabilized_ultimate_catalyst',
    T: 'mekanism:teleportation_core',
    M: 'refinedstorage:machine_casing',
    A: 'mekanism:alloy_atomic'
  }).id('progtech:tier5/rs2_network_receiver')

  // Mekanism Digital Miner (Tier 5)
  event.remove({ id: 'mekanism:digital_miner' })
  event.shaped('mekanism:digital_miner', [
    'UKU',
    'SRS',
    'TAT'
  ], {
    U: 'mekanism:ultimate_control_circuit',
    K: 'progtech:stabilized_ultimate_catalyst',
    S: 'mekanism:logistical_sorter',
    R: 'mekanism:robit',
    T: 'mekanism:teleportation_core',
    A: 'mekanism:alloy_atomic'
  }).id('progtech:tier5/digital_miner')

  // =========================================================================
  // 6. TIER 5 ENDGAME CAPSTONE: ALL PATHS UNITE FOR THE PROGTECH SINGULARITY
  // =========================================================================
  event.shaped('progtech:singularity_chassis', [
    'UPE',
    'RTR',
    'OZU'
  ], {
    U: 'mekanism:ultimate_control_circuit',
    P: 'create:precision_mechanism',
    E: 'actuallyadditions:empowered_emeradic_crystal_block',
    R: '#c:ingots/refined_obsidian',
    T: 'neovitae:tabula_aetherea',
    O: 'enderio:octadic_capacitor',
    Z: 'progtech:stabilized_ultimate_catalyst'
  }).id('progtech:capstone/singularity_chassis')

  event.shaped('progtech:progtech_singularity', [
    'IAI',
    'QCO',
    'LPM'
  ], {
    I: 'cataclysm:ignitium_ingot',
    A: 'mekanism:pellet_antimatter',
    Q: 'mekanism:quantum_entangloporter',
    C: 'progtech:singularity_chassis',
    O: 'neovitae:blood_orb_transcendent',
    L: 'cataclysm:abyssal_egg',
    P: 'mekanism:pellet_polonium',
    M: 'cataclysm:cursium_ingot'
  }).keepIngredient('neovitae:blood_orb_transcendent').id('progtech:capstone/progtech_singularity')
})
