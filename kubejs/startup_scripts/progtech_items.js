// ProgTech Custom Progression Items (Option A Reusable Blueprint Seeds + Capstone)
StartupEvents.registry('item', event => {
  // === OPTION A: REUSABLE BLUEPRINT SEEDS (NEVER CONSUMED IN CATALYST RECIPES) ===
  event.create('progtech:nether_structure_blueprint')
    .displayName('Nether Flux Blueprint')
    .tooltip('§b[Reusable Catalyst]§r Forged once from Nether & dungeon discoveries.')
    .tooltip('§7Not consumed when crafting or assembling Stabilized Advanced Catalysts.')
    .maxStackSize(1)
    .rarity('uncommon')
    .glow(true)

  event.create('progtech:raid_1_blueprint')
    .displayName('Sovereign Core Blueprint')
    .tooltip('§b[Reusable Catalyst]§r Forged once from Raid 1 (Ancient Remnant or Netherite Monstrosity).')
    .tooltip('§7Not consumed when crafting or assembling Stabilized Elite Catalysts.')
    .maxStackSize(1)
    .rarity('rare')
    .glow(true)

  event.create('progtech:raid_2_blueprint')
    .displayName('Harbinger Matrix Blueprint')
    .tooltip('§b[Reusable Catalyst]§r Forged once from Raid 2 (The Harbinger or Ender Guardian).')
    .tooltip('§7Not consumed when crafting or assembling Stabilized Ultimate Catalysts.')
    .maxStackSize(1)
    .rarity('epic')
    .glow(true)

  // === STABILIZED TIER CATALYSTS (SCALABLE VIA FACTORY AUTOMATION) ===
  event.create('progtech:stabilized_advanced_catalyst')
    .displayName('Stabilized Advanced Catalyst')
    .tooltip('§7Tier 2 -> Tier 3 gate catalyst. Automatable via Create Sequenced Assembly for 2x yield.')
    .rarity('uncommon')

  event.create('progtech:stabilized_elite_catalyst')
    .displayName('Stabilized Elite Catalyst')
    .tooltip('§7Tier 3 -> Tier 4 gate catalyst. Automatable via Create Sequenced Assembly for 2x yield.')
    .rarity('rare')

  event.create('progtech:stabilized_ultimate_catalyst')
    .displayName('Stabilized Ultimate Catalyst')
    .tooltip('§7Tier 4 -> Tier 5 gate catalyst. Automatable via Create Sequenced Assembly for 2x yield.')
    .rarity('epic')

  // === TIER 5 ENDGAME CAPSTONE ===
  event.create('progtech:singularity_chassis')
    .displayName('ProgTech Singularity Chassis')
    .tooltip('§7Precision-engineered frame uniting Create, Mekanism, Actually Additions, Silent Gear, and Neo Vitae.')
    .rarity('rare')

  event.create('progtech:progtech_singularity')
    .displayName('The ProgTech Singularity')
    .tooltip('§6§l[ENDGAME CAPSTONE]§r The pinnacle of Tech, Magic, Automation, and Co-op Raids.')
    .tooltip('§7Unites Antimatter, Divinus Orb of Vitae, all Raid 3 Bosses, and MAX-tier engineering.')
    .maxStackSize(1)
    .rarity('epic')
    .glow(true)
})
