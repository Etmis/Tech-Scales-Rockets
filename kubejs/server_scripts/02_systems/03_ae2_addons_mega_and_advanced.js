// kubejs/server_scripts/02_systems/03_ae2_addons_mega_and_advanced.js

ServerEvents.recipes(event => {
    // ========================================================================
    // 1. MEGA CELLS (Fáze 3 -> Fáze 6)
    // ========================================================================
    // Odstraníme pouze původní výrobu z Inscriberu; duplikace pomocí Iron Blocku zůstává
    event.remove({ id: 'megacells:inscriber/accumulation_processor_press' })
    event.shaped('megacells:accumulation_processor_press', [
        'VSV',
        'CQE',
        'VKV'
    ], {
        V: 'allthemodium:vibranium_ingot',
        S: 'astralsorcery:starmetal_ingot',
        C: 'ae2:calculation_processor',
        Q: 'ae2:singularity',
        E: 'ae2:engineering_processor',
        K: 'megacells:sky_steel_ingot'
    }).id('kubejs:megacells/accumulation_processor_press')

    event.remove({ output: 'megacells:bulk_cell_component' })
    event.shaped('megacells:bulk_cell_component', [
        'DSD',
        'AGA',
        'DMD'
    ], {
        D: 'ad_astra:desh_plate',
        S: 'ae2:spatial_cell_component_2',
        A: 'megacells:accumulation_processor',
        G: 'ae2:quartz_vibrant_glass',
        M: 'megacells:cell_component_1m'
    }).id('kubejs:megacells/bulk_cell_component')

    event.remove({ output: 'megacells:radioactive_cell_component' })
    event.shaped('megacells:radioactive_cell_component', [
        'DAD',
        'RGR',
        'OCO'
    ], {
        D: 'ad_astra:desh_plate',
        A: 'megacells:accumulation_processor',
        R: 'mekanism:radioactive_waste_barrel',
        G: 'ae2:quartz_vibrant_glass',
        O: 'ad_astra:ostrum_plate',
        C: 'ae2:cell_component_256k'
    }).id('kubejs:megacells/radioactive_cell_component')

    event.remove({ output: 'megacells:cell_component_64m' })
    event.shaped('megacells:cell_component_64m', [
        'UAU',
        'MGM',
        'CMC'
    ], {
        U: 'allthemodium:unobtainium_ingot',
        A: 'megacells:accumulation_processor',
        M: 'megacells:cell_component_16m',
        G: 'ae2:quartz_vibrant_glass',
        C: 'ad_astra:calorite_plate'
    }).id('kubejs:megacells/cell_component_64m')

    // ========================================================================
    // 2. ADVANCED AE (Fáze 2 -> Fáze 7)
    // ========================================================================
    event.remove({ output: 'advanced_ae:adv_pattern_encoder' })
    event.shaped('advanced_ae:adv_pattern_encoder', [
        'SPS',
        'EBE',
        'SPS'
    ], {
        S: 'astralsorcery:starmetal_ingot',
        P: 'industrialforegoing:plastic',
        E: 'ae2:engineering_processor',
        B: 'ae2:blank_pattern'
    }).id('kubejs:advanced_ae/adv_pattern_encoder')

    event.remove({ output: 'advanced_ae:adv_pattern_provider_upgrade' })
    event.shaped('advanced_ae:adv_pattern_provider_upgrade', [
        'AR',
        'EL'
    ], {
        A: 'allthemodium:allthemodium_nugget',
        R: 'minecraft:redstone',
        E: 'minecraft:ender_pearl',
        L: 'ae2:logic_processor'
    }).id('kubejs:advanced_ae/adv_pattern_provider_upgrade')

    // Zachováme block <-> cable part konverzi (smalladvpatpro2, smalladvpatpropart)
    event.remove({ id: 'advanced_ae:smalladvpatpro' })
    event.shaped('advanced_ae:small_adv_pattern_provider', [
        'PU',
        'AA'
    ], {
        P: 'ae2:pattern_provider',
        U: 'advanced_ae:adv_pattern_provider_upgrade',
        A: 'allthemodium:allthemodium_nugget'
    }).id('kubejs:advanced_ae/small_adv_pattern_provider')

    // Zachováme block <-> cable part konverzi (advpatpro2, advpatpropart)
    event.remove({ id: 'advanced_ae:eaeadvpatpro' })
    event.shapeless('advanced_ae:adv_pattern_provider', [
        'extendedae:ex_pattern_provider',
        'advanced_ae:adv_pattern_provider_upgrade'
    ]).id('kubejs:advanced_ae/adv_pattern_provider')

    event.remove({ output: 'advanced_ae:reaction_chamber' })
    event.shaped('advanced_ae:reaction_chamber', [
        'DMD',
        'VCV',
        'ELE'
    ], {
        D: 'ad_astra:desh_plate',
        M: 'ae2:condenser',
        V: 'allthemodium:vibranium_ingot',
        C: 'ae2:vibration_chamber',
        E: 'ae2:fluix_dust',
        L: 'mekanism:elite_control_circuit'
    }).id('kubejs:advanced_ae/reaction_chamber')

    event.remove({ output: 'advanced_ae:quantum_structure' })
    event.shaped('4x advanced_ae:quantum_structure', [
        'CGC',
        'SUS',
        'CGC'
    ], {
        C: 'ad_astra:calorite_plate',
        G: 'ae2:quartz_vibrant_glass',
        S: 'ae2:smooth_sky_stone_block',
        U: 'allthemodium:unobtainium_ingot'
    }).id('kubejs:advanced_ae/quantum_structure')

    event.remove({ output: 'advanced_ae:quantum_core' })
    event.shaped('advanced_ae:quantum_core', [
        'UIU',
        'AQT',
        'UVU'
    ], {
        U: 'allthemodium:unobtainium_ingot',
        I: 'cataclysm:ignitium_ingot',
        A: 'advanced_ae:quantum_accelerator',
        Q: 'advanced_ae:quantum_unit',
        T: 'advanced_ae:quantum_storage_256',
        V: 'cataclysm:void_core'
    }).id('kubejs:advanced_ae/quantum_core')

    event.remove({ output: 'advanced_ae:quantum_crafter' })
    event.shaped('advanced_ae:quantum_crafter', [
        'SCS',
        'KUK',
        'SAS'
    ], {
        S: 'advanced_ae:shattered_singularity',
        C: 'cataclysm:cursium_ingot',
        K: 'ae2:cell_component_64k',
        U: 'advanced_ae:quantum_unit',
        A: 'advanced_ae:quantum_accelerator'
    }).id('kubejs:advanced_ae/quantum_crafter')

    event.remove({ output: 'advanced_ae:data_entangler' })
    event.shaped('advanced_ae:data_entangler', [
        'PQP',
        'WUW',
        'TCT'
    ], {
        P: 'mekanism:pellet_antimatter',
        Q: 'advanced_ae:quantum_storage_256',
        W: 'cataclysm:witherite_ingot',
        U: 'advanced_ae:quantum_unit',
        T: 'advanced_ae:shattered_singularity',
        C: 'advanced_ae:quantum_core'
    }).id('kubejs:advanced_ae/data_entangler')

    event.remove({ output: 'advanced_ae:quantum_multi_threader' })
    event.shaped('advanced_ae:quantum_multi_threader', [
        'PAP',
        'WUW',
        'ECE'
    ], {
        P: 'mekanism:pellet_antimatter',
        A: 'advanced_ae:quantum_accelerator',
        W: 'cataclysm:witherite_ingot',
        U: 'advanced_ae:quantum_unit',
        E: 'extendedae:concurrent_processor',
        C: 'advanced_ae:quantum_core'
    }).id('kubejs:advanced_ae/quantum_multi_threader')
})
