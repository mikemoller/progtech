// ProgTech Server Script 01: Core Tier Gates, Neo Vitae <-> Tech Weave, Option A Reusable Catalysts, and Capstone
// Verified against 1.21.1 NeoForge mod JARs (Create 6.0.10, Mekanism 10.7.19.85, AA 1.3.26, Neo Vitae 1.1.54, RS2 2.0.9, Cataclysm 3.33, QuarryPlus 21.1.170, CC 1.122.0)

ServerEvents.recipes(event => {
  // =========================================================================
  // 1. TWO-WAY WEAVE: NEO VITAE ORBS REQUIRE PREVIOUS TIER TECH
  // =========================================================================
  // Orb T2 (Discipulus / Apprentice): Create Brass Block (Tier 1 -> Magic)
  event.remove({ id: 'neovitae:ara_vitae/apprentice_blood_orb' })
  event.custom({
    type: 'neovitae:ara_vitae_recipe',
    bloodNeeded: 5000,
    craftSpeed: 5,
    drainSpeed: 5,
    input: { item: 'create:brass_block' },
    minTier: 1,
    output: { count: 1, id: 'neovitae:blood_orb_apprentice' }
  }).id('progtech:ara_vitae/apprentice_blood_orb')

  // Orb T3 (Veneficus / Magician): Mekanism Steel Casing (Tier 2 -> Magic)
  event.remove({ id: 'neovitae:ara_vitae/magician_blood_orb' })
  event.custom({
    type: 'neovitae:ara_vitae_recipe',
    bloodNeeded: 25000,
    craftSpeed: 20,
    drainSpeed: 20,
    input: { item: 'mekanism:steel_casing' },
    minTier: 2,
    output: { count: 1, id: 'neovitae:blood_orb_magician' }
  }).id('progtech:ara_vitae/magician_blood_orb')

  // Orb T4 (Magus / Master): Actually Additions Empowered Restonia Block (Tier 3 -> Magic)
  event.remove({ id: 'neovitae:ara_vitae/master_blood_orb' })
  event.custom({
    type: 'neovitae:ara_vitae_recipe',
    bloodNeeded: 40000,
    craftSpeed: 25,
    drainSpeed: 20,
    input: { item: 'actuallyadditions:empowered_restonia_crystal_block' },
    minTier: 3,
    output: { count: 1, id: 'neovitae:blood_orb_master' }
  }).id('progtech:ara_vitae/master_blood_orb')

  // Orb T5 (Dominus / Archmage): Mekanism Elite Control Circuit (Tier 4 -> Magic)
  event.remove({ id: 'neovitae:ara_vitae/archmage_blood_orb' })
  event.custom({
    type: 'neovitae:ara_vitae_recipe',
    bloodNeeded: 80000,
    craftSpeed: 50,
    drainSpeed: 40,
    input: { item: 'mekanism:elite_control_circuit' },
    minTier: 4,
    output: { count: 1, id: 'neovitae:blood_orb_archmage' }
  }).id('progtech:ara_vitae/archmage_blood_orb')

  // Orb T6 (Divinus / Transcendent): Mekanism Antimatter Pellet (Tier 5 -> Magic)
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
  // 2. TIER 1 -> TIER 2 GATE: CREATE + ACTUALLY ADDITIONS + ORB T2 -> MEKANISM
  // =========================================================================
  event.remove({ id: 'mekanism:metallurgic_infuser' })
  event.shaped('mekanism:metallurgic_infuser', [
    'ABA',
    'RFR',
    'COC'
  ], {
    A: 'create:andesite_alloy',
    B: '#c:ingots/brass',
    R: 'actuallyadditions:restonia_crystal',
    F: 'minecraft:furnace',
    C: 'actuallyadditions:enori_crystal',
    O: 'neovitae:blood_orb_apprentice'
  }).keepIngredient('neovitae:blood_orb_apprentice').id('progtech:tier2/metallurgic_infuser')

  event.remove({ id: 'mekanism:steel_casing' })
  event.shaped('mekanism:steel_casing', [
    'SBE',
    'BGB',
    'EBO'
  ], {
    S: '#c:ingots/steel',
    B: '#c:ingots/brass',
    E: 'actuallyadditions:enori_crystal',
    G: '#c:ingots/osmium',
    O: 'neovitae:blood_orb_apprentice'
  }).keepIngredient('neovitae:blood_orb_apprentice').id('progtech:tier2/steel_casing')

  event.remove({ id: 'mekanism:enrichment_chamber' })
  event.shaped('mekanism:enrichment_chamber', [
    'PCP',
    'ASA',
    'PCP'
  ], {
    P: 'actuallyadditions:palis_crystal',
    C: 'mekanism:basic_control_circuit',
    A: 'mekanism:alloy_infused',
    S: 'mekanism:steel_casing'
  }).id('progtech:tier2/enrichment_chamber')

  // =========================================================================
  // 3. OPTION A: REUSABLE BLUEPRINT SEEDS & CATALYST REPLICATION
  // =========================================================================
  // --- Tier 2 -> 3: Nether Flux Blueprint ---
  event.shaped('progtech:nether_structure_blueprint', [
    'BQR',
    'QOQ',
    'RQB'
  ], {
    B: 'minecraft:blaze_rod',
    Q: 'minecraft:netherite_scrap',
    R: 'actuallyadditions:restonia_crystal',
    O: 'neovitae:blood_orb_magician'
  }).keepIngredient('neovitae:blood_orb_magician').id('progtech:blueprint/nether_flux')

  // Solo-friendly crafting (1x output, blueprint NEVER consumed)
  event.shaped('progtech:stabilized_advanced_catalyst', [
    'ABA',
    'CTC',
    'APA'
  ], {
    A: 'mekanism:alloy_infused',
    B: 'progtech:nether_structure_blueprint',
    C: 'actuallyadditions:diamatine_crystal',
    T: 'neovitae:tabula_robur',
    P: 'create:precision_mechanism'
  }).keepIngredient('progtech:nether_structure_blueprint').id('progtech:catalyst/advanced_craft')

  // Automated Create Sequenced Assembly (2x yield bonus! Blueprint stays in Deployer via keepHeldItem)
  event.custom({
    type: 'create:sequenced_assembly',
    ingredient: { item: 'neovitae:tabula_robur' },
    loops: 2,
    results: [{ count: 2, id: 'progtech:stabilized_advanced_catalyst' }],
    sequence: [
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'neovitae:tabula_robur' },
          { item: 'mekanism:alloy_infused' }
        ],
        results: [{ id: 'neovitae:tabula_robur' }]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'neovitae:tabula_robur' },
          { item: 'actuallyadditions:diamatine_crystal' }
        ],
        results: [{ id: 'neovitae:tabula_robur' }]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'neovitae:tabula_robur' },
          { item: 'progtech:nether_structure_blueprint' }
        ],
        keepHeldItem: true,
        results: [{ id: 'neovitae:tabula_robur' }]
      },
      {
        type: 'create:pressing',
        ingredients: [{ item: 'neovitae:tabula_robur' }],
        results: [{ id: 'neovitae:tabula_robur' }]
      }
    ],
    transitional_item: { id: 'neovitae:tabula_robur' }
  }).id('progtech:catalyst/advanced_assembly')

  // --- Tier 3 -> 4: Raid 1 Blueprint (Ancient Remnant OR Netherite Monstrosity) ---
  event.shaped('progtech:raid_1_blueprint', [
    'ERE',
    'BOB',
    'ERE'
  ], {
    E: 'actuallyadditions:empowered_restonia_crystal',
    R: 'cataclysm:remnant_skull',
    B: 'cataclysm:ancient_metal_ingot',
    O: 'neovitae:blood_orb_master'
  }).keepIngredient('neovitae:blood_orb_master').id('progtech:blueprint/raid_1_remnant')

  event.shaped('progtech:raid_1_blueprint', [
    'ERE',
    'BOB',
    'ERE'
  ], {
    E: 'actuallyadditions:empowered_restonia_crystal',
    R: 'cataclysm:monstrous_horn',
    B: 'cataclysm:lava_power_cell',
    O: 'neovitae:blood_orb_master'
  }).keepIngredient('neovitae:blood_orb_master').id('progtech:blueprint/raid_1_monstrosity')

  // Solo-friendly crafting (1x output, blueprint kept)
  event.shaped('progtech:stabilized_elite_catalyst', [
    'RBR',
    'ETE',
    'RCR'
  ], {
    R: 'mekanism:alloy_reinforced',
    B: 'progtech:raid_1_blueprint',
    E: 'actuallyadditions:empowered_diamatine_crystal',
    T: 'neovitae:tabula_animata',
    C: 'actuallyadditions:empowered_palis_crystal'
  }).keepIngredient('progtech:raid_1_blueprint').id('progtech:catalyst/elite_craft')

  // Automated Create Sequenced Assembly (2x yield bonus!)
  event.custom({
    type: 'create:sequenced_assembly',
    ingredient: { item: 'neovitae:tabula_animata' },
    loops: 2,
    results: [{ count: 2, id: 'progtech:stabilized_elite_catalyst' }],
    sequence: [
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'neovitae:tabula_animata' },
          { item: 'mekanism:alloy_reinforced' }
        ],
        results: [{ id: 'neovitae:tabula_animata' }]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'neovitae:tabula_animata' },
          { item: 'actuallyadditions:empowered_diamatine_crystal' }
        ],
        results: [{ id: 'neovitae:tabula_animata' }]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'neovitae:tabula_animata' },
          { item: 'progtech:raid_1_blueprint' }
        ],
        keepHeldItem: true,
        results: [{ id: 'neovitae:tabula_animata' }]
      },
      {
        type: 'create:pressing',
        ingredients: [{ item: 'neovitae:tabula_animata' }],
        results: [{ id: 'neovitae:tabula_animata' }]
      }
    ],
    transitional_item: { id: 'neovitae:tabula_animata' }
  }).id('progtech:catalyst/elite_assembly')

  // --- Tier 4 -> 5: Raid 2 Blueprint (The Harbinger OR Ender Guardian) ---
  event.shaped('progtech:raid_2_blueprint', [
    'AEA',
    'WOC',
    'AEA'
  ], {
    A: 'mekanism:alloy_atomic',
    E: 'actuallyadditions:empowered_emeradic_crystal',
    W: 'cataclysm:witherite_block',
    C: 'actuallyadditions:empowered_void_crystal',
    O: 'neovitae:blood_orb_archmage'
  }).keepIngredient('neovitae:blood_orb_archmage').id('progtech:blueprint/raid_2_harbinger')

  event.shaped('progtech:raid_2_blueprint', [
    'AEA',
    'WOC',
    'AEA'
  ], {
    A: 'mekanism:alloy_atomic',
    E: 'actuallyadditions:empowered_emeradic_crystal',
    W: 'cataclysm:gauntlet_of_guard',
    C: 'actuallyadditions:empowered_void_crystal',
    O: 'neovitae:blood_orb_archmage'
  }).keepIngredient('neovitae:blood_orb_archmage').id('progtech:blueprint/raid_2_guardian')

  // Solo-friendly crafting (1x output, blueprint kept)
  event.shaped('progtech:stabilized_ultimate_catalyst', [
    'ABA',
    'ETE',
    'AVA'
  ], {
    A: 'mekanism:alloy_atomic',
    B: 'progtech:raid_2_blueprint',
    E: 'actuallyadditions:empowered_emeradic_crystal',
    T: 'neovitae:tabula_spiritus',
    V: 'actuallyadditions:empowered_void_crystal'
  }).keepIngredient('progtech:raid_2_blueprint').id('progtech:catalyst/ultimate_craft')

  // Automated Create Sequenced Assembly (2x yield bonus!)
  event.custom({
    type: 'create:sequenced_assembly',
    ingredient: { item: 'neovitae:tabula_spiritus' },
    loops: 2,
    results: [{ count: 2, id: 'progtech:stabilized_ultimate_catalyst' }],
    sequence: [
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'neovitae:tabula_spiritus' },
          { item: 'mekanism:alloy_atomic' }
        ],
        results: [{ id: 'neovitae:tabula_spiritus' }]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'neovitae:tabula_spiritus' },
          { item: 'actuallyadditions:empowered_emeradic_crystal' }
        ],
        results: [{ id: 'neovitae:tabula_spiritus' }]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'neovitae:tabula_spiritus' },
          { item: 'progtech:raid_2_blueprint' }
        ],
        keepHeldItem: true,
        results: [{ id: 'neovitae:tabula_spiritus' }]
      },
      {
        type: 'create:pressing',
        ingredients: [{ item: 'neovitae:tabula_spiritus' }],
        results: [{ id: 'neovitae:tabula_spiritus' }]
      }
    ],
    transitional_item: { id: 'neovitae:tabula_spiritus' }
  }).id('progtech:catalyst/ultimate_assembly')

  // =========================================================================
  // 4. MEKANISM CONTROL CIRCUIT GATES (TIER 2 -> 3 -> 4 -> 5)
  // =========================================================================
  event.remove({ id: 'mekanism:control_circuit/advanced' })
  event.shaped('mekanism:advanced_control_circuit', [
    'AOA',
    'BCB',
    'AKA'
  ], {
    A: 'mekanism:alloy_infused',
    O: 'neovitae:blood_orb_magician',
    B: 'actuallyadditions:restonia_crystal',
    C: 'mekanism:basic_control_circuit',
    K: 'progtech:stabilized_advanced_catalyst'
  }).keepIngredient('neovitae:blood_orb_magician').id('progtech:circuits/advanced')

  event.remove({ id: 'mekanism:control_circuit/elite' })
  event.shaped('mekanism:elite_control_circuit', [
    'ROR',
    'ECE',
    'RKR'
  ], {
    R: 'mekanism:alloy_reinforced',
    O: 'neovitae:blood_orb_master',
    E: 'actuallyadditions:empowered_palis_crystal',
    C: 'mekanism:advanced_control_circuit',
    K: 'progtech:stabilized_elite_catalyst'
  }).keepIngredient('neovitae:blood_orb_master').id('progtech:circuits/elite')

  event.remove({ id: 'mekanism:control_circuit/ultimate' })
  event.shaped('mekanism:ultimate_control_circuit', [
    'AOA',
    'ECE',
    'AKA'
  ], {
    A: 'mekanism:alloy_atomic',
    O: 'neovitae:blood_orb_archmage',
    E: 'actuallyadditions:empowered_emeradic_crystal',
    C: 'mekanism:elite_control_circuit',
    K: 'progtech:stabilized_ultimate_catalyst'
  }).keepIngredient('neovitae:blood_orb_archmage').id('progtech:circuits/ultimate')

  // =========================================================================
  // 5. QUARRY, FLIGHT, COMPUTERS & REFINED STORAGE 2 GATES
  // =========================================================================
  // QuarryPlus (Tier 2): Steel + Basic Control Circuit + Enori Crystal
  event.remove({ id: 'quarryplus:quarry' })
  event.shaped('quarryplus:quarry', [
    'SCS',
    'EDE',
    'SMS'
  ], {
    S: '#c:ingots/steel',
    C: 'mekanism:basic_control_circuit',
    E: 'actuallyadditions:enori_crystal',
    D: 'minecraft:diamond_pickaxe',
    M: 'mekanism:steel_casing'
  }).id('progtech:tier2/quarryplus')

  // Chunk Destroyer (Tier 5): Ultimate Circuit + Ultimate Catalyst + Orb T5
  event.remove({ id: 'quarryplus:adv_quarry' })
  event.shaped('quarryplus:adv_quarry', [
    'UKU',
    'QOQ',
    'UAU'
  ], {
    U: 'mekanism:ultimate_control_circuit',
    K: 'progtech:stabilized_ultimate_catalyst',
    Q: 'quarryplus:quarry',
    O: 'neovitae:blood_orb_archmage',
    A: 'mekanism:alloy_atomic'
  }).keepIngredient('neovitae:blood_orb_archmage').id('progtech:tier5/chunk_destroyer')

  // CC: Tweaked Computers (Tier 2) & Mining Turtles (Tier 3)
  event.remove({ id: 'computercraft:computer_normal' })
  event.shaped('computercraft:computer_normal', [
    'SRS',
    'SCS',
    'SGS'
  ], {
    S: '#c:ingots/steel',
    R: 'actuallyadditions:restonia_crystal',
    C: 'mekanism:basic_control_circuit',
    G: '#c:glass_panes'
  }).id('progtech:tier2/cc_computer')

  event.remove({ id: 'computercraft:turtle_normal' })
  event.shaped('computercraft:turtle_normal', [
    'AEA',
    'CKC',
    'AMA'
  ], {
    A: 'mekanism:advanced_control_circuit',
    E: 'actuallyadditions:empowered_enori_crystal',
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

  // Mekanism Jetpack (Tier 3 — never Tier 2)
  event.remove({ id: 'mekanism:jetpack' })
  event.shaped('mekanism:jetpack', [
    'SCS',
    'ETE',
    ' K '
  ], {
    S: '#c:ingots/steel',
    C: 'mekanism:advanced_control_circuit',
    E: 'actuallyadditions:empowered_restonia_crystal',
    T: 'mekanism:basic_chemical_tank',
    K: 'progtech:stabilized_advanced_catalyst'
  }).id('progtech:tier3/jetpack')

  // Refined Storage 2 Core (Tier 4 — cathartic digital storage & local wireless)
  event.remove({ id: 'refinedstorage:controller' })
  event.shaped('refinedstorage:controller', [
    'EDE',
    'KMK',
    'EOE'
  ], {
    E: 'mekanism:elite_control_circuit',
    D: 'actuallyadditions:empowered_diamatine_crystal',
    K: 'progtech:stabilized_elite_catalyst',
    M: 'refinedstorage:machine_casing',
    O: 'neovitae:blood_orb_master'
  }).keepIngredient('neovitae:blood_orb_master').id('progtech:tier4/rs2_controller')

  event.remove({ id: 'refinedstorage:wireless_transmitter' })
  event.shaped('refinedstorage:wireless_transmitter', [
    ' P ',
    'EME',
    ' K '
  ], {
    P: 'actuallyadditions:empowered_palis_crystal',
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
    'TOT'
  ], {
    U: 'mekanism:ultimate_control_circuit',
    K: 'progtech:stabilized_ultimate_catalyst',
    S: 'mekanism:logistical_sorter',
    R: 'mekanism:robit',
    T: 'mekanism:teleportation_core',
    O: 'neovitae:blood_orb_archmage'
  }).keepIngredient('neovitae:blood_orb_archmage').id('progtech:tier5/digital_miner')

  // =========================================================================
  // 6. TIER 5 ENDGAME CAPSTONE: THE PROGTECH SINGULARITY
  // =========================================================================
  event.shaped('progtech:singularity_chassis', [
    'UPE',
    'RTR',
    'AZU'
  ], {
    U: 'mekanism:ultimate_control_circuit',
    P: 'create:precision_mechanism',
    E: 'actuallyadditions:empowered_emeradic_crystal_block',
    R: '#c:ingots/refined_obsidian',
    T: 'neovitae:tabula_aetherea',
    A: '#c:ingots/azure_electrum',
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
