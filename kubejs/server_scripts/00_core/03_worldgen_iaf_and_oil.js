// kubejs/server_scripts/00_core/03_worldgen_iaf_and_oil.js

// ============================================================================
// 1. PŘEPSÁNÍ VŠECH BIOME TAGŮ PRO ICE AND FIRE COMMUNITY EDITION (1.21.1)
//    - Overworld, Nether, End a Mining Dimenze: 100% BEZ draků a IAF monster!
//    - The Other (Fáze 3): Fire & Lightning draci + mýtická pouštní/lesní monstra
//    - Glacio (Fáze 4): Ice draci + ledová monstra (Snowy Trolls & Dread Mausoleum)
// ============================================================================
const theOtherAllBiomes = [
    'allthemodium:the_other',
    'allthemodium:desert',
    'allthemodium:desert_hills',
    'allthemodium:badlands',
    'allthemodium:basalt_deltas',
    'allthemodium:crimson_forest',
    'allthemodium:warped_forest',
    'allthemodium:soul_sand_valley'
]

const theOtherFireBiomes = [
    'allthemodium:the_other',
    'allthemodium:badlands',
    'allthemodium:basalt_deltas',
    'allthemodium:crimson_forest'
]

const theOtherLightningBiomes = [
    'allthemodium:desert',
    'allthemodium:desert_hills',
    'allthemodium:badlands',
    'allthemodium:soul_sand_valley'
]

const glacioBiomes = [
    'ad_astra:glacio_ice_peaks',
    'ad_astra:glacio_snowy_barrens'
]

// Kompletní mapa IAF:CE 1.21.1 tagů (nahrazuje smazaný statický datapack kubejs/data/iceandfire)
const iafBiomeTagMap = {
    // A) Dračí doupata a hnízda (IAF:CE structure_gen)
    'iceandfire:structure_gen/fire': theOtherFireBiomes,
    'iceandfire:structure_gen/lightning': theOtherLightningBiomes,
    'iceandfire:structure_gen/ice': glacioBiomes,

    // B) Ostatní IAF struktury (mimo Overworld -> The Other / Glacio)
    'iceandfire:structure_gen/cyclops_cave': ['allthemodium:desert', 'allthemodium:badlands'],
    'iceandfire:structure_gen/gorgon_temple': ['allthemodium:soul_sand_valley'],
    'iceandfire:structure_gen/graveyard': ['allthemodium:the_other'],
    'iceandfire:structure_gen/hydra_cave': ['allthemodium:warped_forest'],
    'iceandfire:structure_gen/mausoleum': glacioBiomes,
    'iceandfire:structure_gen/myrmex_hive_desert': ['allthemodium:desert'],
    'iceandfire:structure_gen/myrmex_hive_jungle': ['allthemodium:the_other'],
    'iceandfire:structure_gen/pixie_village': ['allthemodium:crimson_forest'],
    'iceandfire:structure_gen/siren_island': ['allthemodium:soul_sand_valley'],
    'iceandfire:structure_gen/no_graveyard': [
        '#minecraft:is_overworld',
        '#minecraft:is_nether',
        '#minecraft:is_end',
        '#minecraft:is_ocean',
        '#minecraft:is_beach',
        'minecraft:lush_caves',
        'minecraft:dripstone_caves',
        'minecraft:deep_dark',
        'allthemodium:mining'
    ],

    // C) Spawny IAF entit (mimo Overworld -> The Other / Glacio)
    'iceandfire:entity_gen/amphithere': ['allthemodium:desert', 'allthemodium:desert_hills'],
    'iceandfire:entity_gen/cockatrice': ['allthemodium:desert', 'allthemodium:desert_hills'],
    'iceandfire:entity_gen/deathworm': ['allthemodium:desert'],
    'iceandfire:entity_gen/hippogryph_black': ['allthemodium:the_other'],
    'iceandfire:entity_gen/hippogryph_brown': ['allthemodium:the_other'],
    'iceandfire:entity_gen/hippogryph_chestnut': ['allthemodium:the_other'],
    'iceandfire:entity_gen/hippogryph_creamy': ['allthemodium:the_other'],
    'iceandfire:entity_gen/hippogryph_dark_brown': ['allthemodium:the_other'],
    'iceandfire:entity_gen/hippogryph_gray': ['allthemodium:the_other'],
    'iceandfire:entity_gen/hippogryph_white': ['allthemodium:the_other'],
    'iceandfire:entity_gen/stymphalian_bird': ['allthemodium:warped_forest'],
    'iceandfire:entity_gen/troll_forest': ['allthemodium:crimson_forest'],
    'iceandfire:entity_gen/troll_mountain': ['allthemodium:the_other'],
    'iceandfire:entity_gen/troll_snowy': glacioBiomes,
    'iceandfire:entity_gen/wandering_cyclops': theOtherAllBiomes
}

ServerEvents.tags('worldgen/biome', event => {
    event.add('kubejs:the_other_fire_dragon_biomes', theOtherFireBiomes)
    event.add('kubejs:the_other_lightning_dragon_biomes', theOtherLightningBiomes)
    event.add('kubejs:glacio_dragon_biomes', glacioBiomes)

    Object.entries(iafBiomeTagMap).forEach(([tagId, biomes]) => {
        event.removeAll(tagId)
        event.add(tagId, biomes)
    })

    // Pojistka i pro starší has_structure tagy
    const legacyTagMap = {
        'iceandfire:has_structure/fire_dragon_roost': theOtherFireBiomes,
        'iceandfire:has_structure/fire_dragon_cave': theOtherFireBiomes,
        'iceandfire:has_structure/lightning_dragon_roost': theOtherLightningBiomes,
        'iceandfire:has_structure/lightning_dragon_cave': theOtherLightningBiomes,
        'iceandfire:has_structure/ice_dragon_roost': glacioBiomes,
        'iceandfire:has_structure/ice_dragon_cave': glacioBiomes
    }
    Object.entries(legacyTagMap).forEach(([tagId, biomes]) => {
        event.removeAll(tagId)
        event.add(tagId, biomes)
    })

    // VYPNUTÍ GENERACE ROPY (Ad Astra Oil Well)
    event.removeAll('ad_astra:has_structure/oil_well')
})

// ============================================================================
// 2. VIRTUÁLNÍ DATAPACK PŘES KUBEJS (replace: true pro worldgen + vypnutí ropy)
// ============================================================================
ServerEvents.generateData('after_mods', event => {
    // Zápis všech IAF:CE biome tagů s replace: true přímo z KubeJS
    Object.entries(iafBiomeTagMap).forEach(([tagId, biomes]) => {
        const [namespace, tagPath] = tagId.split(':')
        event.json(`${namespace}:tags/worldgen/biome/${tagPath}`, {
            replace: true,
            values: biomes
        })
    })

    // Vypnutí generace Ad Astra Oil Well ve světě
    event.json('ad_astra:worldgen/structure_set/oil_well', {
        structures: [],
        placement: {
            type: 'minecraft:random_spread',
            salt: 9384752,
            spacing: 32,
            separation: 8
        }
    })
})
