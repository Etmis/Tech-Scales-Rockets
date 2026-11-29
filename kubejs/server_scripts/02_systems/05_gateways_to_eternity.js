// kubejs/server_scripts/02_systems/05_gateways_to_eternity.js

ServerEvents.recipes(event => {
    // ========================================================================
    // GATEWAYS TO ETERNITY (Fáze 1B -> Fáze 5)
    // ========================================================================
    event.remove({ id: 'gateways:hellish_fortress' })

    const gateRecipes = [
        {
            id: 'kubejs:gateways/hellish_fortress_gated',
            gateway: 'gateways:hellish_fortress',
            pattern: ['CSC', 'FEF', 'GBG'],
            key: {
                C: { item: 'twilightforest:carminite' },
                S: { item: 'minecraft:wither_skeleton_skull' },
                F: { item: 'twilightforest:fiery_blood' },
                E: { item: 'minecraft:ender_eye' },
                G: { tag: 'c:storage_blocks/gold' },
                B: { tag: 'c:rods/blaze' }
            }
        },
        {
            id: 'kubejs:gateways/twilight_gauntlet',
            gateway: 'gateways:twilight_gauntlet',
            pattern: ['NCN', 'SES', 'NCN'],
            key: {
                N: { item: 'twilightforest:naga_scale' },
                C: { item: 'twilightforest:carminite' },
                S: { item: 'mekanism:ingot_steel' },
                E: { item: 'minecraft:ender_eye' }
            }
        },
        {
            id: 'kubejs:gateways/other_onslaught',
            gateway: 'gateways:other_onslaught',
            pattern: ['ADA', 'BEB', 'ADA'],
            key: {
                A: { item: 'allthemodium:allthemodium_ingot' },
                D: { item: 'iceandfire:dragonbone' },
                B: { item: 'allthemodium:ancient_stone' },
                E: { item: 'minecraft:ender_eye' }
            }
        },
        {
            id: 'kubejs:gateways/cataclysm_vanguard',
            gateway: 'gateways:cataclysm_vanguard',
            pattern: ['OCO', 'IEI', 'OCO'],
            key: {
                O: { item: 'ad_astra:ostrum_plate' },
                C: { item: 'ad_astra:calorite_plate' },
                I: { item: 'iceandfire:dragonsteel_ice_ingot' },
                E: { item: 'minecraft:ender_eye' }
            }
        }
    ]

    gateRecipes.forEach(gate => {
        event.custom({
            type: 'gateways:gate_recipe',
            group: 'gateways',
            pattern: gate.pattern,
            key: gate.key,
            result: {
                id: 'gateways:gate_pearl'
            },
            gateway: gate.gateway
        }).id(gate.id)
    })
})
