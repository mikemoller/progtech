// ProgTech Server Script 03: Clean, Monotonic Raw Ore Processing Curve
// Guarantees every single tier is an unmistakable upgrade:
//   Tier 0 Furnace:              1.00x
//   Tier 0 Create Millstone:     ~1.20x
//   Tier 1 Create Crush+Wash:    ~1.33x (+ secondary nuggets/XP)
//   Tier 2 Mekanism Enrichment:  1.50x (2 raw -> 3 dust, upgraded from vanilla 3 -> 4)
//   Tier 3 Mekanism Purification:2.00x (1 raw -> 2 clumps, vanilla)
//   Tier 4 Mekanism Injection:   3.00x (1 raw -> 3 shards, upgraded from vanilla 3 -> 8)
//   Tier 5 Mekanism Dissolution: 4.50x (2 raw -> 1800 mB dirty slurry = 9 ingots, upgraded from vanilla 3 -> 2000 mB)

ServerEvents.recipes(event => {
  const mekMetals = ['iron', 'gold', 'copper', 'osmium', 'tin', 'lead', 'uranium']

  mekMetals.forEach(metal => {
    // Tier 2: Enrichment Chamber -> 1.5x on raw ore (2 raw -> 3 dust)
    event.remove({ id: `mekanism:processing/${metal}/dust/from_raw_ore` })
    event.custom({
      type: 'mekanism:enriching',
      input: { count: 2, tag: `c:raw_materials/${metal}` },
      output: { count: 3, id: `mekanism:dust_${metal}` }
    }).id(`progtech:ore_curve/enriching_raw_${metal}`)

    // Tier 4: Chemical Injection Chamber -> 3.0x on raw ore (1 raw -> 3 shards)
    event.remove({ id: `mekanism:processing/${metal}/shard/from_raw_ore` })
    event.custom({
      type: 'mekanism:injecting',
      chemical_input: { amount: 1, chemical: 'mekanism:hydrogen_chloride' },
      item_input: { count: 1, tag: `c:raw_materials/${metal}` },
      output: { count: 3, id: `mekanism:shard_${metal}` },
      per_tick_usage: true
    }).id(`progtech:ore_curve/injecting_raw_${metal}`)

    // Tier 5: Chemical Dissolution Chamber -> 4.5x on raw ore (2 raw -> 1800 mB dirty slurry = 9 ingots)
    event.remove({ id: `mekanism:processing/${metal}/slurry/dirty/from_raw_ore` })
    event.custom({
      type: 'mekanism:dissolution',
      chemical_input: { amount: 2, chemical: 'mekanism:sulfuric_acid' },
      item_input: { count: 2, tag: `c:raw_materials/${metal}` },
      output: { amount: 1800, id: `mekanism:dirty_${metal}` },
      per_tick_usage: true
    }).id(`progtech:ore_curve/dissolution_raw_${metal}`)
  })
})
