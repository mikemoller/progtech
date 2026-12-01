// ProgTech Server Script 02: Excessive Utilities & Actually Additions Gates and Balance
// Keeps Mekanism as the primary power/ore backbone and preserves visible logistics in Tiers 0-2.

ServerEvents.recipes(event => {
  // =========================================================================
  // 1. EXCESSIVE UTILITIES: DISABLE PARALLEL ORE-2X & OP FE GENERATORS
  // =========================================================================
  const xuDisabled = [
    'excessive_utilities:crusher',
    'excessive_utilities:rainbow_generator',
    'excessive_utilities:nether_star_generator',
    'excessive_utilities:overclocked_generator',
    'excessive_utilities:halitosis_generator',
    'excessive_utilities:death_generator',
    'excessive_utilities:ender_generator',
    'excessive_utilities:disenchantment_generator',
    'excessive_utilities:explosive_generator',
    'excessive_utilities:heated_redstone_generator',
    'excessive_utilities:magmatic_generator'
  ]
  xuDisabled.forEach(item => event.remove({ output: item }))

  // =========================================================================
  // 2. EXCESSIVE UTILITIES: TIER 3 TRANSFER NODES & ENDER QUARRY
  // =========================================================================
  event.remove({ output: 'excessive_utilities:transfer_pipe' })
  event.shaped('8x excessive_utilities:transfer_pipe', [
    'SSS',
    'GPG',
    'SSS'
  ], {
    S: '#c:ingots/steel',
    G: '#c:glass_blocks',
    P: 'prettypipes:pipe'
  }).id('progtech:tier3/xu_transfer_pipe')

  event.remove({ output: 'excessive_utilities:item_transfer_node' })
  event.shaped('excessive_utilities:item_transfer_node', [
    ' C ',
    'PTP',
    'SKR'
  ], {
    C: 'mekanism:advanced_control_circuit',
    P: 'excessive_utilities:transfer_pipe',
    T: '#c:chests/wooden',
    S: '#c:ingots/steel',
    K: 'progtech:stabilized_advanced_catalyst',
    R: 'actuallyadditions:restonia_crystal'
  }).id('progtech:tier3/xu_item_transfer_node')

  event.remove({ output: 'excessive_utilities:fluid_transfer_node' })
  event.shaped('excessive_utilities:fluid_transfer_node', [
    ' C ',
    'PTP',
    'SKB'
  ], {
    C: 'mekanism:advanced_control_circuit',
    P: 'excessive_utilities:transfer_pipe',
    T: 'minecraft:bucket',
    S: '#c:ingots/steel',
    K: 'progtech:stabilized_advanced_catalyst',
    B: 'actuallyadditions:palis_crystal'
  }).id('progtech:tier3/xu_fluid_transfer_node')

  event.remove({ output: 'excessive_utilities:energy_transfer_node' })
  event.shaped('excessive_utilities:energy_transfer_node', [
    ' C ',
    'PTP',
    'SKE'
  ], {
    C: 'mekanism:advanced_control_circuit',
    P: 'excessive_utilities:transfer_pipe',
    T: 'mekanism:basic_universal_cable',
    S: '#c:ingots/steel',
    K: 'progtech:stabilized_advanced_catalyst',
    E: 'actuallyadditions:empowered_restonia_crystal'
  }).id('progtech:tier3/xu_energy_transfer_node')

  // Ender Quarry (Tier 3) + gated top upgrades (Tier 4/5)
  event.remove({ output: 'excessive_utilities:ender_quarry' })
  event.shaped('excessive_utilities:ender_quarry', [
    'ECE',
    'KQK',
    'SDS'
  ], {
    E: 'excessive_utilities:ender_core',
    C: 'mekanism:advanced_control_circuit',
    K: 'progtech:stabilized_advanced_catalyst',
    Q: 'quarryplus:quarry',
    S: '#c:ingots/osmium',
    D: 'actuallyadditions:empowered_diamatine_crystal'
  }).id('progtech:tier3/ender_quarry')

  event.remove({ output: 'excessive_utilities:ender_quarry_speed_three_upgrade' })
  event.shaped('excessive_utilities:ender_quarry_speed_three_upgrade', [
    'ECE',
    'KUK',
    'ERE'
  ], {
    E: 'actuallyadditions:empowered_restonia_crystal',
    C: 'mekanism:elite_control_circuit',
    K: 'progtech:stabilized_elite_catalyst',
    U: 'excessive_utilities:ender_quarry_speed_two_upgrade',
    R: 'mekanism:alloy_reinforced'
  }).id('progtech:tier4/ender_quarry_speed_three')

  event.remove({ output: 'excessive_utilities:ender_quarry_world_hole_upgrade' })
  event.shaped('excessive_utilities:ender_quarry_world_hole_upgrade', [
    'UAU',
    'KMK',
    'UAU'
  ], {
    U: 'mekanism:ultimate_control_circuit',
    A: 'mekanism:alloy_atomic',
    K: 'progtech:stabilized_ultimate_catalyst',
    M: 'excessive_utilities:ender_quarry_upgrade_base'
  }).id('progtech:tier5/ender_quarry_world_hole')

  // =========================================================================
  // 3. EXCESSIVE UTILITIES: TIER 5 QUANTUM QUARRY, WIRELESS FE & ANGEL RING
  // =========================================================================
  event.remove({ output: 'excessive_utilities:quantum_quarry' })
  event.shaped('excessive_utilities:quantum_quarry', [
    'UKU',
    'EQE',
    'AOA'
  ], {
    U: 'mekanism:ultimate_control_circuit',
    K: 'progtech:stabilized_ultimate_catalyst',
    E: 'excessive_utilities:ender_core',
    Q: 'excessive_utilities:ender_quarry',
    A: 'mekanism:alloy_atomic',
    O: 'neovitae:blood_orb_archmage'
  }).keepIngredient('neovitae:blood_orb_archmage').id('progtech:tier5/quantum_quarry')

  event.remove({ output: 'excessive_utilities:quantum_quarry_actuator' })
  event.shaped('excessive_utilities:quantum_quarry_actuator', [
    'ATA',
    'UKU',
    'AEA'
  ], {
    A: 'mekanism:alloy_atomic',
    T: 'mekanism:teleportation_core',
    U: 'mekanism:ultimate_control_circuit',
    K: 'progtech:stabilized_ultimate_catalyst',
    E: 'excessive_utilities:ender_core'
  }).id('progtech:tier5/quantum_quarry_actuator')

  const xuTier5Wireless = [
    'excessive_utilities:wireless_fe_battery',
    'excessive_utilities:wireless_fe_transmitter',
    'excessive_utilities:ender_transmitter',
    'excessive_utilities:ender_receiver'
  ]
  xuTier5Wireless.forEach(item => {
    event.remove({ output: item })
  })

  event.shaped('excessive_utilities:wireless_fe_battery', [
    'UKU',
    'TCT',
    'AOA'
  ], {
    U: 'mekanism:ultimate_control_circuit',
    K: 'progtech:stabilized_ultimate_catalyst',
    T: 'mekanism:teleportation_core',
    C: 'mekanism:ultimate_energy_cube',
    A: 'mekanism:alloy_atomic',
    O: 'neovitae:blood_orb_archmage'
  }).keepIngredient('neovitae:blood_orb_archmage').id('progtech:tier5/xu_wireless_fe_battery')

  event.shaped('excessive_utilities:wireless_fe_transmitter', [
    ' T ',
    'UKU',
    ' A '
  ], {
    T: 'mekanism:teleportation_core',
    U: 'mekanism:ultimate_control_circuit',
    K: 'progtech:stabilized_ultimate_catalyst',
    A: 'mekanism:alloy_atomic'
  }).id('progtech:tier5/xu_wireless_fe_transmitter')

  event.shaped('excessive_utilities:ender_transmitter', [
    'UKU',
    'ETE',
    'AOA'
  ], {
    U: 'mekanism:ultimate_control_circuit',
    K: 'progtech:stabilized_ultimate_catalyst',
    E: 'excessive_utilities:ender_core',
    T: 'mekanism:teleportation_core',
    A: 'mekanism:alloy_atomic',
    O: 'neovitae:blood_orb_archmage'
  }).keepIngredient('neovitae:blood_orb_archmage').id('progtech:tier5/xu_ender_transmitter')

  event.shaped('excessive_utilities:ender_receiver', [
    'AOA',
    'ETE',
    'UKU'
  ], {
    U: 'mekanism:ultimate_control_circuit',
    K: 'progtech:stabilized_ultimate_catalyst',
    E: 'excessive_utilities:ender_core',
    T: 'mekanism:teleportation_core',
    A: 'mekanism:alloy_atomic',
    O: 'neovitae:blood_orb_archmage'
  }).keepIngredient('neovitae:blood_orb_archmage').id('progtech:tier5/xu_ender_receiver')

  // Angel Ring (Tier 5 creative flight — keeps 64 GP runtime cost!)
  // Remove all 6 default unstable recipes while preserving the 6 cosmetic wing conversion recipes
  ;[
    'excessive_utilities:unstable/angel_ring_gold',
    'excessive_utilities:unstable/angel_ring_invisible',
    'excessive_utilities:unstable/angel_ring_bat',
    'excessive_utilities:unstable/angel_ring_butterfly',
    'excessive_utilities:unstable/angel_ring_feather',
    'excessive_utilities:unstable/angel_ring_demon'
  ].forEach(id => event.remove({ id: id }))
  event.shaped('excessive_utilities:angel_ring', [
    'IUI',
    'KAK',
    'POJ'
  ], {
    I: 'cataclysm:ignitium_ingot',
    U: 'mekanism:ultimate_control_circuit',
    K: 'progtech:stabilized_ultimate_catalyst',
    A: 'mekanism:pellet_antimatter',
    P: 'actuallyadditions:empowered_emeradic_crystal',
    O: 'neovitae:blood_orb_transcendent',
    J: 'mekanism:jetpack_armored'
  }).keepIngredient('neovitae:blood_orb_transcendent').id('progtech:tier5/angel_ring')

  // =========================================================================
  // 4. ACTUALLY ADDITIONS: REMOVE COMPETING ORE/MINER/WIRELESS, WEAVE IN RECONS/EMPOWERER
  // =========================================================================
  const aaDisabled = [
    'actuallyadditions:crusher',
    'actuallyadditions:crusher_double',
    'actuallyadditions:vertical_digger',
    'actuallyadditions:lens_of_the_miner',
    'actuallyadditions:oil_generator',
    'actuallyadditions:laser_relay',
    'actuallyadditions:laser_relay_advanced',
    'actuallyadditions:laser_relay_extreme',
    'actuallyadditions:laser_relay_fluids',
    'actuallyadditions:laser_relay_item',
    'actuallyadditions:laser_relay_item_advanced',
    'actuallyadditions:phantom_itemface',
    'actuallyadditions:phantom_liquiface',
    'actuallyadditions:phantom_energyface',
    'actuallyadditions:phantom_redstoneface',
    'actuallyadditions:phantom_breaker',
    'actuallyadditions:phantom_placer',
    'actuallyadditions:phantom_booster'
  ]
  aaDisabled.forEach(item => event.remove({ output: item }))

  // Atomic Reconstructor (Tier 1.5 — Brass + Andesite stepping stone into Mekanism!)
  event.remove({ id: 'actuallyadditions:atomic_reconstructor' })
  event.shaped('actuallyadditions:atomic_reconstructor', [
    'ABA',
    'RCR',
    'ABA'
  ], {
    A: 'create:andesite_alloy',
    B: '#c:ingots/brass',
    R: 'minecraft:redstone',
    C: 'actuallyadditions:iron_casing'
  }).id('progtech:tier1/atomic_reconstructor')

  // Empowerer (Tier 2.5/3 — bridges Basic Electric into Tier 3 Magitech!)
  event.remove({ id: 'actuallyadditions:empowerer' })
  event.shaped('actuallyadditions:empowerer', [
    ' R ',
    'SCS',
    'MDM'
  ], {
    R: 'actuallyadditions:restonia_crystal',
    S: '#c:ingots/steel',
    C: 'mekanism:basic_control_circuit',
    M: 'mekanism:steel_casing',
    D: 'actuallyadditions:display_stand'
  }).id('progtech:tier2/empowerer')
})
