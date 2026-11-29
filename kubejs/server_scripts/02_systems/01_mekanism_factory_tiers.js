// kubejs/server_scripts/02_systems/01_mekanism_factory_tiers.js

ServerEvents.recipes(event => {
    // 1. Všech 9 typů továren a jejich výchozí 1-slotové stroje z Fáze 0
    const factoryTypes = {
        smelting: 'mekanism:energized_smelter',
        enriching: 'mekanism:enrichment_chamber',
        crushing: 'mekanism:crusher',
        compressing: 'mekanism:osmium_compressor',
        combining: 'mekanism:combiner',
        purifying: 'mekanism:purification_chamber',
        injecting: 'mekanism:chemical_injection_chamber',
        infusing: 'mekanism:metallurgic_infuser',
        sawing: 'mekanism:precision_sawmill'
    }

    // ========================================================================
    // 2. ZÁKLADNÍ MEKANISM TIERY (Fáze 1A -> Konec Fáze 4: 3, 5, 7, 9 slotů)
    // ========================================================================
    const baseTiers = [
        {
            name: 'basic',
            prevTier: null,
            circuit: 'mekanism:basic_control_circuit',
            catalyst: 'twilightforest:naga_scale',           // Fáze 1A: Naga Scales
            secondary: 'industrialforegoing:plastic'         // Fáze 0/1A: IF Plastic
        },
        {
            name: 'advanced',
            prevTier: 'basic',
            circuit: 'mekanism:advanced_control_circuit',
            catalyst: 'allthemodium:allthemodium_ingot',     // Fáze 2: Allthemodium
            secondary: 'mekanism:ingot_osmium'
        },
        {
            name: 'elite',
            prevTier: 'advanced',
            circuit: 'mekanism:elite_control_circuit',
            catalyst: 'allthemodium:vibranium_ingot',        // Fáze 4: Vibranium + Desh
            secondary: 'ad_astra:desh_ingot'
        },
        {
            name: 'ultimate',
            prevTier: 'elite',
            circuit: 'mekanism:ultimate_control_circuit',
            catalyst: 'iceandfire:dragonsteel_ice_ingot',    // Konec Fáze 4: Ice Dragonsteel + Calorite
            secondary: 'ad_astra:calorite_ingot'
        }
    ]

    baseTiers.forEach(tier => {
        const installerId = `mekanism:${tier.name}_tier_installer`

        // A) Upravený recept na Tier Installer (vždy prázdný střed!)
        event.remove({ output: installerId })
        event.shaped(installerId, [
            'MCM',
            'S S',
            'MCM'
        ], {
            M: tier.catalyst,
            C: tier.circuit,
            S: tier.secondary
        })

        // B) Upravený recept na všech 9 Factory bloků daného Tieru (nativní Mekanism přenos dat)
        Object.entries(factoryTypes).forEach(([typeKey, baseMachine]) => {
            const factoryId = `mekanism:${tier.name}_${typeKey}_factory`
            const coreMachine = tier.prevTier
                ? `mekanism:${tier.prevTier}_${typeKey}_factory`
                : baseMachine

            event.remove({ output: factoryId })
            event.custom({
                type: 'mekanism:mek_data',
                pattern: [
                    'MCM',
                    'SIS',
                    'MCM'
                ],
                key: {
                    M: { item: tier.catalyst },
                    C: { item: tier.circuit },
                    S: { item: tier.secondary },
                    I: { item: coreMachine }
                },
                result: {
                    id: factoryId,
                    count: 1
                }
            })
        })
    })

    // ========================================================================
    // 3. MEKANISM: EXTRAS TIERY (Fáze 5 -> Fáze 7: 11, 13, 15, 17 slotů)
    // ========================================================================
    const extraTiers = [
        {
            name: 'absolute', // 11 slotů (Vlna 5A: Ancient Remnant + Monstrosity)
            prevNamespace: 'mekanism',
            prevTier: 'ultimate',
            circuit: 'mekanism_extras:absolute_control_circuit',
            catalyst: 'cataclysm:ancient_metal_ingot',
            secondary: 'ad_astra:calorite_ingot',
            leftCore: 'cataclysm:monstrous_horn',
            rightCore: 'cataclysm:monstrous_horn'
        },
        {
            name: 'supreme',  // 13 slotů (Fáze 6: Unobtainium + Ignis + Leviathan Abyssal Egg)
            prevNamespace: 'mekanism_extras',
            prevTier: 'absolute',
            circuit: 'mekanism_extras:supreme_control_circuit',
            catalyst: 'allthemodium:unobtainium_ingot',
            secondary: 'cataclysm:ignitium_ingot',
            leftCore: 'cataclysm:abyssal_egg',
            rightCore: 'cataclysm:ignitium_ingot'
        },
        {
            name: 'cosmic',   // 15 slotů (Fáze 6: Unobtainium + Void Core + Cursium + Celestial Crystal)
            prevNamespace: 'mekanism_extras',
            prevTier: 'supreme',
            circuit: 'mekanism_extras:cosmic_control_circuit',
            catalyst: 'allthemodium:unobtainium_ingot',
            secondary: 'astralsorcery:celestial_crystal',
            leftCore: 'cataclysm:void_core',
            rightCore: 'cataclysm:cursium_ingot'
        },
        {
            name: 'infinite', // 17 slotů (Fáze 7: Antihmota + Harbinger + Masterchef Apple)
            prevNamespace: 'mekanism_extras',
            prevTier: 'cosmic',
            circuit: 'mekanism_extras:infinite_control_circuit',
            catalyst: 'mekanism:pellet_antimatter',
            secondary: 'cataclysm:witherite_ingot',
            leftCore: 'allthemodium:allthemodium_apple',
            rightCore: 'cataclysm:witherite_ingot'
        }
    ]

    extraTiers.forEach(tier => {
        const installerId = `mekanism_extras:${tier.name}_tier_installer`

        // A) Upravený recept na Extras Tier Installer (VŽDY prázdný střed!)
        event.remove({ output: installerId })
        event.shaped(installerId, [
            'MCM',
            'L R',
            'MSM'
        ], {
            M: tier.catalyst,
            C: tier.circuit,
            L: tier.leftCore,
            R: tier.rightCore,
            S: tier.secondary
        })

        // B) Upravený recept na všech 9 Extras Factory bloků daného Tieru
        Object.keys(factoryTypes).forEach(typeKey => {
            const factoryId = `mekanism_extras:${tier.name}_${typeKey}_factory`
            const coreMachine = `${tier.prevNamespace}:${tier.prevTier}_${typeKey}_factory`

            event.remove({ output: factoryId })
            event.custom({
                type: 'mekanism:mek_data',
                pattern: [
                    'MCM',
                    'LIR',
                    'MSM'
                ],
                key: {
                    M: { item: tier.catalyst },
                    C: { item: tier.circuit },
                    L: { item: tier.leftCore },
                    R: { item: tier.rightCore },
                    S: { item: tier.secondary },
                    I: { item: coreMachine }
                },
                result: {
                    id: factoryId,
                    count: 1
                }
            })
        })
    })
})
