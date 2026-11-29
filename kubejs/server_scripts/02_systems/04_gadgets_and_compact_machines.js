// kubejs/server_scripts/02_systems/04_gadgets_and_compact_machines.js

ServerEvents.recipes(event => {
    // ========================================================================
    // 1. BUILDING GADGETS 2 (Fáze 0 -> Fáze 2)
    // ========================================================================
    event.remove({ output: 'buildinggadgets2:gadget_building' })
    event.shaped('buildinggadgets2:gadget_building', [
        'SPS',
        'OTO',
        'SLS'
    ], {
        S: 'mekanism:ingot_steel',
        P: 'industrialforegoing:plastic',
        O: 'mekanism:ingot_osmium',
        T: 'mekanism:energy_tablet',
        L: 'minecraft:lapis_lazuli'
    }).id('kubejs:buildinggadgets2/gadget_building')

    event.remove({ output: 'buildinggadgets2:template_manager' })
    event.shaped('buildinggadgets2:template_manager', [
        'SPS',
        'PRP',
        'SLS'
    ], {
        S: 'mekanism:ingot_steel',
        P: 'industrialforegoing:plastic',
        R: 'minecraft:paper',
        L: 'minecraft:lapis_lazuli'
    }).id('kubejs:buildinggadgets2/template_manager')

    event.remove({ output: 'buildinggadgets2:gadget_exchanging' })
    event.shaped('buildinggadgets2:gadget_exchanging', [
        'SNS',
        'DTD',
        'PLP'
    ], {
        S: 'mekanism:ingot_steel',
        N: 'twilightforest:naga_scale',
        D: 'minecraft:diamond',
        T: 'mekanism:energy_tablet',
        P: 'industrialforegoing:plastic',
        L: 'minecraft:lapis_lazuli'
    }).id('kubejs:buildinggadgets2/gadget_exchanging')

    event.remove({ output: 'buildinggadgets2:gadget_copy_paste' })
    event.shaped('buildinggadgets2:gadget_copy_paste', [
        'SCS',
        'EBE',
        'PLP'
    ], {
        S: 'mekanism:ingot_steel',
        C: 'twilightforest:carminite',
        E: 'minecraft:emerald',
        B: 'mekanism:basic_control_circuit',
        P: 'industrialforegoing:plastic',
        L: 'minecraft:lapis_lazuli'
    }).id('kubejs:buildinggadgets2/gadget_copy_paste')

    event.remove({ output: 'buildinggadgets2:gadget_cut_paste' })
    event.shaped('buildinggadgets2:gadget_cut_paste', [
        'MAM',
        'SKS',
        'PAP'
    ], {
        M: 'astralsorcery:starmetal_ingot',
        A: 'allthemodium:allthemodium_nugget',
        S: 'minecraft:shears',
        K: 'mekanism:advanced_control_circuit',
        P: 'industrialforegoing:plastic'
    }).id('kubejs:buildinggadgets2/gadget_cut_paste')

    event.remove({ output: 'buildinggadgets2:gadget_destruction' })
    event.shaped('buildinggadgets2:gadget_destruction', [
        'EAE',
        'PKP',
        'DND'
    ], {
        E: 'minecraft:echo_shard',
        A: 'allthemodium:allthemodium_nugget',
        P: 'minecraft:ender_pearl',
        K: 'mekanism:advanced_control_circuit',
        D: 'industrialforegoing:plastic',
        N: 'astralsorcery:starmetal_ingot'
    }).id('kubejs:buildinggadgets2/gadget_destruction')

    // ========================================================================
    // 2. COMPACT MACHINES (Fáze 1B -> Fáze 6)
    // ========================================================================
    event.remove({ output: 'compactmachines:wall' })
    event.shaped('16x compactmachines:wall', [
        'DDD',
        'SPS',
        'DDD'
    ], {
        D: 'minecraft:polished_deepslate',
        S: 'mekanism:ingot_steel',
        P: 'industrialforegoing:plastic'
    }).id('kubejs:compactmachines/wall')

    event.remove({ output: 'compactmachines:shrinking_module' })
    event.shaped('compactmachines:shrinking_module', [
        'OCO',
        'PEP',
        'OAO'
    ], {
        O: 'mekanism:ingot_osmium',
        C: 'twilightforest:carminite',
        P: 'minecraft:sticky_piston',
        E: 'minecraft:ender_eye',
        A: 'ae2:annihilation_core'
    }).id('kubejs:compactmachines/shrinking_module')

    event.remove({ output: 'compactmachines:enlarging_module' })
    event.shaped('compactmachines:enlarging_module', [
        'OCO',
        'PEP',
        'OFO'
    ], {
        O: 'mekanism:ingot_osmium',
        C: 'twilightforest:carminite',
        P: 'minecraft:piston',
        E: 'minecraft:ender_eye',
        F: 'ae2:formation_core'
    }).id('kubejs:compactmachines/enlarging_module')

    event.remove({ output: 'compactmachines:personal_shrinking_device' })
    event.shaped('compactmachines:personal_shrinking_device', [
        'SGS',
        'ETC',
        'SKS'
    ], {
        S: 'mekanism:ingot_steel',
        G: 'ae2:quartz_glass',
        E: 'compactmachines:enlarging_module',
        T: 'mekanism:teleportation_core',
        C: 'compactmachines:shrinking_module',
        K: 'twilightforest:carminite'
    }).id('kubejs:compactmachines/personal_shrinking_device')

    event.remove({ id: /^compactmachines:new_machine_.*/ })
    const compactMachineTiers = [
        ['tiny', '#C95B13', 'mekanism:ingot_osmium'],
        ['small', '#D4D2D2', 'twilightforest:knightmetal_ingot'],
        ['normal', '#FBF236', 'astralsorcery:starmetal_ingot'],
        ['large', '#211B2E', 'allthemodium:allthemodium_ingot'],
        ['farming', '#00FF00', 'industrialforegoing:hydroponic_bed'],
        ['giant', '#43D6CD', 'allthemodium:vibranium_ingot'],
        ['colossal', '#423F42', 'ad_astra:calorite_plate'],
        ['soaryn', '#7B2FBE', 'allthemodium:unobtainium_ingot']
    ]

    compactMachineTiers.forEach(([templateName, color, catalyst]) => {
        event.custom({
            type: 'minecraft:crafting_shaped',
            category: 'misc',
            pattern: [
                'WWW',
                'EPS',
                'WWW'
            ],
            key: {
                W: { item: 'compactmachines:wall' },
                E: { item: 'compactmachines:enlarging_module' },
                S: { item: 'compactmachines:shrinking_module' },
                P: { item: catalyst }
            },
            result: {
                id: 'compactmachines:new_machine',
                count: 1,
                components: {
                    'compactmachines:machine_color': color,
                    'compactmachines:room_template': `compactmachines:${templateName}`
                }
            }
        }).id(`kubejs:compactmachines/new_machine_${templateName}`)
    })
})
