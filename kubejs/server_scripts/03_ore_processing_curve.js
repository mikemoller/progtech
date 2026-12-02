// ProgTech Server Script 03: Clean, Monotonic Raw Ore Processing Curve (Fast 2x, Deep Endgame)
// Guarantees every tier is an unmistakable upgrade (and stacks with Fortune III ~2.2x raw ore):
//   Tier 0 Furnace:                   1.00x
//   Tier 0 Create Millstone:          ~1.20x (optional Create path)
//   Tier 1 Create Crush+Wash:         ~1.33x (+ byproducts, optional Create path)
//   Tier 1 Actually Additions Crusher: 1.50x (1 dust + 50% bonus dust — fast early electric!)
//   Tier 1 Ender IO SAG Mill:          1.80x (stock 1 dust + 80% bonus + byproducts; >2x w/ Grinding Balls)
//   Tier 2 Mekanism Enrichment:        2.00x (1 raw -> 2 dust, classic clean ore doubling!)
//   Tier 3 Mekanism Purification:      3.00x (1 raw -> 3 clumps)
//   Tier 4 Mekanism Injection:         4.00x (1 raw -> 4 shards)
//   Tier 5 Mekanism Dissolution:       5.00x (1 raw -> 1000 mB dirty slurry = 5 ingots; ~11x w/ Fortune III!)

ServerEvents.recipes(event => {
  const mekMetals = ['iron', 'gold', 'copper', 'osmium', 'tin', 'lead', 'uranium']

  mekMetals.forEach(metal => {
    // Tier 1: Actually Additions Crusher -> 1.5x on raw ore (1 dust + 50% chance of 2nd dust)
    event.custom({
      type: 'actuallyadditions:crushing',
      ingredient: { tag: `c:raw_materials/${metal}` },
      result: [
        { result: { count: 1, id: `mekanism:dust_${metal}` } },
        { chance: 0.5, result: { count: 1, id: `mekanism:dust_${metal}` } }
      ]
    }).id(`progtech:ore_curve/aa_crushing_raw_${metal}`)

    // Tier 2: Mekanism Enrichment Chamber -> 2.0x on raw ore (1 raw -> 2 dust)
    event.remove({ id: `mekanism:processing/${metal}/dust/from_raw_ore` })
    event.custom({
      type: 'mekanism:enriching',
      input: { count: 1, tag: `c:raw_materials/${metal}` },
      output: { count: 2, id: `mekanism:dust_${metal}` }
    }).id(`progtech:ore_curve/enriching_raw_${metal}`)

    // Tier 3: Mekanism Purification Chamber -> 3.0x on raw ore (1 raw -> 3 clumps)
    event.remove({ id: `mekanism:processing/${metal}/clump/from_raw_ore` })
    event.custom({
      type: 'mekanism:purifying',
      chemical_input: { amount: 1, chemical: 'mekanism:oxygen' },
      item_input: { count: 1, tag: `c:raw_materials/${metal}` },
      output: { count: 3, id: `mekanism:clump_${metal}` },
      per_tick_usage: true
    }).id(`progtech:ore_curve/purifying_raw_${metal}`)

    // Tier 4: Mekanism Chemical Injection Chamber -> 4.0x on raw ore (1 raw -> 4 shards)
    event.remove({ id: `mekanism:processing/${metal}/shard/from_raw_ore` })
    event.custom({
      type: 'mekanism:injecting',
      chemical_input: { amount: 1, chemical: 'mekanism:hydrogen_chloride' },
      item_input: { count: 1, tag: `c:raw_materials/${metal}` },
      output: { count: 4, id: `mekanism:shard_${metal}` },
      per_tick_usage: true
    }).id(`progtech:ore_curve/injecting_raw_${metal}`)

    // Tier 5: Mekanism Chemical Dissolution Chamber -> 5.0x on raw ore (1 raw -> 1000 mB dirty slurry = 5 ingots)
    event.remove({ id: `mekanism:processing/${metal}/slurry/dirty/from_raw_ore` })
    event.custom({
      type: 'mekanism:dissolution',
      chemical_input: { amount: 1, chemical: 'mekanism:sulfuric_acid' },
      item_input: { count: 1, tag: `c:raw_materials/${metal}` },
      output: { amount: 1000, id: `mekanism:dirty_${metal}` },
      per_tick_usage: true
    }).id(`progtech:ore_curve/dissolution_raw_${metal}`)
  })
})
