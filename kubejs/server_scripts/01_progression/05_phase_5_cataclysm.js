// kubejs/server_scripts/01_progression/05_phase_5_cataclysm.js

ServerEvents.recipes(event => {
    // 1. ANCIENT REMNANT (Vlna 5A)
    event.remove({ output: 'cataclysm:necklace_of_the_desert' })
    event.shaped('cataclysm:necklace_of_the_desert', [
        'DSD',
        'DND',
        ' B '
    ], {
        D: 'ad_astra:desh_plate',
        S: 'astralsorcery:starmetal_ingot',
        N: 'minecraft:nether_star',
        B: 'iceandfire:dragonbone'
    })

    // Odměna Vlny 5A: Absolute Induction Cell vyžaduje Monstrous Horn & Ancient Metal
    event.remove({ output: 'mekanism_extras:absolute_induction_cell' })
    event.shaped('mekanism_extras:absolute_induction_cell', [
        'RAR',
        'UCU',
        'RMR'
    ], {
        R: 'mekanism_extras:alloy_radiance',
        A: 'cataclysm:ancient_metal_ingot',
        U: 'mekanism:ultimate_induction_cell',
        C: 'mekanism_extras:absolute_control_circuit',
        M: 'cataclysm:monstrous_horn'
    })

    // 2. IGNIS (Vlna 5B)
    event.remove({ output: 'cataclysm:burning_ashes' })
    event.shaped('cataclysm:burning_ashes', [
        ' S ',
        'OFO',
        ' B '
    ], {
        S: 'iceandfire:dragonsteel_fire_ingot',
        O: 'ad_astra:ostrum_plate',
        F: 'twilightforest:fiery_blood',
        B: 'iceandfire:fire_dragon_blood'
    })

    // 3. THE LEVIATHAN (Vlna 5B - Ocean's Delight + Roll Delight!)
    event.remove({ output: 'cataclysm:abyssal_sacrifice' })
    event.shaped('cataclysm:abyssal_sacrifice', [
        'CCC',
        'OER',
        'IHI'
    ], {
        C: 'ad_astra:calorite_ingot',
        O: 'oceansdelight:guardian_soup',
        E: 'minecraft:heart_of_the_sea',
        R: '#kubejs:roll_delight_sushi',
        I: 'ad_astra:ice_shard',
        H: 'iceandfire:ice_dragon_blood'
    })

    // 4. ENDER GUARDIAN (Vlna 5B)
    event.remove({ output: 'cataclysm:void_eye' })
    event.shaped('cataclysm:void_eye', [
        'COC',
        'OEO',
        'CBC'
    ], {
        C: 'ad_astra:calorite_plate',
        O: 'ad_astra:ostrum_plate',
        E: 'astralsorcery:celestial_crystal',
        B: 'iceandfire:ice_dragon_blood'
    })
})
