// kubejs/server_scripts/02_systems/02_hearts_and_apotheosis.js

ServerEvents.recipes(event => {
    // ========================================================================
    // 1. BAUBLEY HEART CANISTERS (Řady životů Fáze 1B -> Fáze 6 + Gastronomie)
    // ========================================================================

    // Základní Canister (Fáze 1B - vyžaduje Carminite a Osmium)
    event.remove({ output: 'bhc:canister' })
    event.shaped('bhc:canister', [
        ' O ',
        'ICI',
        ' I '
    ], {
        O: 'mekanism:ingot_osmium',
        I: 'minecraft:iron_ingot',
        C: 'twilightforest:carminite'
    })

    // Fáze 1B: Red Heart Canister (2. řada životů - Carminite + Meef Stroganoff / Twilight Delight + Mead)
    event.remove({ output: 'bhc:red_heart_canister' })
    event.shaped('bhc:red_heart_canister', [
        'FCF',
        'RNR',
        'BMB'
    ], {
        F: '#kubejs:twilight_delight_feast',
        C: 'twilightforest:carminite',
        R: 'bhc:red_heart',
        N: 'bhc:canister',
        B: 'minecraft:bone',
        M: 'brewinandchewin:mead'
    })

    // Fáze 3: Yellow (Orange) Heart Canister (3. řada životů - Allthemodium + Dračí kosti + Bloody Mary + Cocktails Delight)
    event.remove({ output: 'bhc:yellow_heart_canister' })
    event.shaped('bhc:yellow_heart_canister', [
        'DAD',
        'YRY',
        'BKC'
    ], {
        D: 'iceandfire:dragonbone',
        A: 'allthemodium:allthemodium_ingot',
        Y: 'bhc:yellow_heart',
        R: 'bhc:red_heart_canister',
        B: 'brewinandchewin:bloody_mary',
        K: 'iceandfire:dragonbone',
        C: '#kubejs:cocktails_delight_drink'
    })

    // Fáze 4: Green Heart Canister (4. řada životů - Desh + Ostrum + End's Delight Dračí hostina)
    event.remove({ output: 'bhc:green_heart_canister' })
    event.shaped('bhc:green_heart_canister', [
        'DOD',
        'GYG',
        'DED'
    ], {
        D: 'ad_astra:desh_ingot',
        O: 'ad_astra:ostrum_ingot',
        G: 'bhc:green_heart',
        Y: 'bhc:yellow_heart_canister',
        E: 'ends_delight:dragon_leg_with_sauce'
    })

    // Fáze 6: Blue Heart Canister (5. řada životů - Cursium + Ignitium + Void Core + Ocean's Delight + Roll Delight + Farmer's Pizzeria)
    event.remove({ output: 'bhc:blue_heart_canister' })
    event.shaped('bhc:blue_heart_canister', [
        'CIV',
        'BGB',
        'OSP'
    ], {
        C: 'cataclysm:cursium_ingot',
        I: 'cataclysm:ignitium_ingot',
        V: 'cataclysm:void_core',
        B: 'bhc:blue_heart',
        G: 'bhc:green_heart_canister',
        O: 'oceansdelight:guardian_soup',
        S: '#kubejs:roll_delight_sushi',
        P: 'farmerspizzeria:abyssal_marinara_pizza'
    })

    // ========================================================================
    // 2. APOTHIC ENCHANTING (Knihovny Fáze 1A -> Fáze 6)
    // ========================================================================

    // Fáze 1A: HellShelf & SeaShelf (Naga Scale + Aquamarine z Astral Sorcery)
    event.remove({ output: 'apothic_enchanting:hellshelf' })
    event.shaped('apothic_enchanting:hellshelf', [
        'NNN',
        'SBS',
        'NAN'
    ], {
        N: 'minecraft:nether_bricks',
        S: 'twilightforest:naga_scale',
        B: 'minecraft:bookshelf',
        A: 'astralsorcery:aquamarine'
    })

    event.remove({ output: 'apothic_enchanting:seashelf' })
    event.shaped('apothic_enchanting:seashelf', [
        'PPP',
        'SBS',
        'PAP'
    ], {
        P: 'minecraft:prismarine_bricks',
        S: 'twilightforest:naga_scale',
        B: 'minecraft:bookshelf',
        A: 'astralsorcery:aquamarine'
    })

    // Fáze 2: Dormant Deepshelf (Allthemodium + Echo Shard)
    event.remove({ output: 'apothic_enchanting:dormant_deepshelf' })
    event.shaped('apothic_enchanting:dormant_deepshelf', [
        'CEC',
        'ABA',
        'CEC'
    ], {
        C: 'minecraft:cracked_deepslate_tiles',
        E: 'minecraft:echo_shard',
        A: 'allthemodium:allthemodium_ingot',
        B: 'apothic_enchanting:hellshelf'
    })

    // Fáze 3: Endshelf (Vibranium + Dragon Bone)
    event.remove({ output: 'apothic_enchanting:endshelf' })
    event.shaped('apothic_enchanting:endshelf', [
        'EEE',
        'VBV',
        'DDD'
    ], {
        E: 'minecraft:end_stone_bricks',
        V: 'allthemodium:vibranium_ingot',
        B: 'apothic_enchanting:echoing_deepshelf',
        D: 'iceandfire:dragonbone'
    })

    // Fáze 4: Pearlescent Endshelf (Desh + Ostrum)
    event.remove({ output: 'apothic_enchanting:pearl_endshelf' })
    event.shaped('apothic_enchanting:pearl_endshelf', [
        'DOD',
        'PBP',
        'DOD'
    ], {
        D: 'ad_astra:desh_plate',
        O: 'ad_astra:ostrum_plate',
        P: 'minecraft:ender_pearl',
        B: 'apothic_enchanting:endshelf'
    })

    // Fáze 6: Draconic Endshelf (Unobtainium + Ignitium + Void Core + Cursium)
    event.remove({ output: 'apothic_enchanting:draconic_endshelf' })
    event.shaped('apothic_enchanting:draconic_endshelf', [
        'UIU',
        'VBV',
        'UCU'
    ], {
        U: 'allthemodium:unobtainium_ingot',
        I: 'cataclysm:ignitium_ingot',
        V: 'cataclysm:void_core',
        B: 'apothic_enchanting:pearl_endshelf',
        C: 'cataclysm:cursium_ingot'
    })

    // ========================================================================
    // 3. APOTHEOSIS ADVENTURE (Stoly & Sigily zamčené podle Fází 1B -> 7)
    //    Zabraňuje early-game power spiku (žádné Mythic/4-socket brnění ve Fázi 3!)
    // ========================================================================

    // Fáze 1B: Salvaging Table (Carminite + Fiery Ingot + Osmium)
    event.remove({ output: 'apotheosis:salvaging_table' })
    event.shaped('apotheosis:salvaging_table', [
        'FCF',
        'OSO',
        'III'
    ], {
        F: 'twilightforest:fiery_ingot',
        C: 'twilightforest:carminite',
        O: 'mekanism:ingot_osmium',
        S: 'minecraft:smithing_table',
        I: 'minecraft:iron_block'
    })

    // Fáze 2: Gem-Fused Slate (Allthemodium + Gem Dust + Deepslate)
    // Zamyká všechny pokročilé sigily za Fázi 2!
    event.remove({ output: 'apotheosis:gem_fused_slate' })
    event.shaped('4x apotheosis:gem_fused_slate', [
        'DGD',
        'GAG',
        'DGD'
    ], {
        D: 'minecraft:deepslate',
        G: 'apotheosis:gem_dust',
        A: 'allthemodium:allthemodium_ingot'
    })

    // Fáze 2: Simple Reforging Table (Max Rare reforging! Allthemodium + Starmetal)
    event.remove({ output: 'apotheosis:simple_reforging_table' })
    event.shaped('apotheosis:simple_reforging_table', [
        'ASA',
        'GEG',
        'FFF'
    ], {
        A: 'allthemodium:allthemodium_ingot',
        S: 'astralsorcery:starmetal_ingot',
        G: 'apotheosis:gem_dust',
        E: 'minecraft:enchanting_table',
        F: 'apotheosis:gem_fused_slate'
    })

    // Fáze 2: Sigil of Rebirth (palivo pro Simple & Full Reforging Table)
    event.remove({ output: 'apotheosis:sigil_of_rebirth' })
    event.shaped('4x apotheosis:sigil_of_rebirth', [
        'FTF',
        'GAG',
        'FBF'
    ], {
        F: 'apotheosis:gem_fused_slate',
        T: 'apotheosis:timeworn_fabric',
        G: 'apotheosis:gem_dust',
        A: 'allthemodium:allthemodium_ingot',
        B: 'minecraft:blaze_powder'
    })

    // Fáze 3: Gem Cutting Table (Vibranium + Dragonbone — až v The Other!)
    event.remove({ output: 'apotheosis:gem_cutting_table' })
    event.shaped('apotheosis:gem_cutting_table', [
        'VDV',
        'FSF',
        'DDD'
    ], {
        V: 'allthemodium:vibranium_ingot',
        D: 'iceandfire:dragonbone',
        F: 'apotheosis:gem_fused_slate',
        S: 'minecraft:shears'
    })

    // Fáze 3: Sigil of Withdrawal (bezpečné vyjmutí gemů — Vibranium)
    event.remove({ output: 'apotheosis:sigil_of_withdrawal' })
    event.shaped('2x apotheosis:sigil_of_withdrawal', [
        'FVF',
        'PEP',
        'FGF'
    ], {
        F: 'apotheosis:gem_fused_slate',
        V: 'allthemodium:vibranium_ingot',
        P: 'minecraft:ender_pearl',
        E: 'minecraft:blaze_rod',
        G: 'apotheosis:gem_dust'
    })

    // Fáze 4: Sigil of Socketing (bonusové socket sloty až po Marsu & Fire Dragonsteel!)
    event.remove({ output: 'apotheosis:sigil_of_socketing' })
    event.shaped('2x apotheosis:sigil_of_socketing', [
        'FOF',
        'DAD',
        'FGF'
    ], {
        F: 'apotheosis:gem_fused_slate',
        O: 'ad_astra:ostrum_ingot',
        D: 'iceandfire:dragonsteel_fire_ingot',
        A: 'apotheosis:arcane_sands',
        G: 'apotheosis:gem_dust'
    })

    // Konec Fáze 5 / Vstup do Fáze 6: Full Reforging Table (Epic & Mythic reforging!)
    event.remove({ output: 'apotheosis:reforging_table' })
    event.shaped('apotheosis:reforging_table', [
        'IVC',
        'ASA',
        'FFF'
    ], {
        I: 'cataclysm:ignitium_ingot',
        V: 'cataclysm:void_core',
        C: 'cataclysm:cursium_ingot',
        A: 'apotheosis:arcane_sands',
        S: 'apotheosis:simple_reforging_table',
        F: 'apotheosis:gem_fused_slate'
    })

    // Fáze 7: Augmenting Table (100% Max Affixes & deterministický Mythic Creative Flight — náhrada za Angel Ring!)
    event.remove({ output: 'apotheosis:augmenting_table' })
    event.shaped('apotheosis:augmenting_table', [
        'UPU',
        'GRG',
        'WCW'
    ], {
        U: 'allthemodium:unobtainium_ingot',
        P: 'mekanism:pellet_antimatter',
        G: 'apotheosis:godforged_pearl',
        R: 'apotheosis:reforging_table',
        W: 'cataclysm:witherite_ingot',
        C: 'astralsorcery:celestial_crystal'
    })

    // Fáze 7: Sigil of Enhancement (palivo pro Augmenting Table — 4x za 1 Antimatter Pellet)
    event.remove({ output: 'apotheosis:sigil_of_enhancement' })
    event.shaped('4x apotheosis:sigil_of_enhancement', [
        'FGF',
        'WPW',
        'FGF'
    ], {
        F: 'apotheosis:gem_fused_slate',
        G: 'apotheosis:godforged_pearl',
        W: 'cataclysm:witherite_ingot',
        P: 'mekanism:pellet_antimatter'
    })
})

// ============================================================================
// 4. APOTHEOSIS WORLD TIERS PROGRESSION (Ctrl + T svázané s Fázemi modpacku!)
//    Haven (F0-1A, Eterna 30) -> Frontier (F1B, Eterna 45) -> Ascent (F3, Eterna 60)
//    -> Summit (F5, Eterna 75) -> Pinnacle (F6-7, Eterna 100 & Mythic/Perfect Gems)
// ============================================================================
ServerEvents.generateData('after_mods', event => {
    // Frontier (Fáze 1B - pozdní Twilight Forest)
    event.json('apotheosis:advancement/progression/frontier', {
        parent: 'apotheosis:progression/root',
        display: {
            icon: { id: 'twilightforest:carminite' },
            title: { text: 'World Tier: Frontier (Phase 1B)' },
            description: { text: 'Phase 1B: Obtain Carminite and a Fiery Ingot in the Twilight Forest to unlock the Frontier World Tier (Uncommon/Rare loot, Flawed Gems, Max Eterna 45).' },
            frame: 'task',
            show_toast: true,
            announce_to_chat: true,
            hidden: false
        },
        criteria: {
            has_carminite: {
                trigger: 'minecraft:inventory_changed',
                conditions: { items: [{ items: 'twilightforest:carminite' }] }
            },
            has_fiery: {
                trigger: 'minecraft:inventory_changed',
                conditions: { items: [{ items: 'twilightforest:fiery_ingot' }] }
            }
        },
        requirements: [['has_carminite'], ['has_fiery']]
    })

    // Ascent (Fáze 3 - The Other, Vibranium & Draci)
    event.json('apotheosis:advancement/progression/ascent', {
        parent: 'apotheosis:progression/frontier',
        display: {
            icon: { id: 'allthemodium:vibranium_ingot' },
            title: { text: 'World Tier: Ascent (Phase 3)' },
            description: { text: 'Phase 3: Obtain a Vibranium Ingot and Dragon Bone in The Other to unlock the Ascent World Tier (Rare/Epic loot, Normal Gems, Max Eterna 60).' },
            frame: 'goal',
            show_toast: true,
            announce_to_chat: true,
            hidden: false
        },
        criteria: {
            has_vibranium: {
                trigger: 'minecraft:inventory_changed',
                conditions: { items: [{ items: 'allthemodium:vibranium_ingot' }] }
            },
            has_dragonbone: {
                trigger: 'minecraft:inventory_changed',
                conditions: { items: [{ items: 'iceandfire:dragonbone' }] }
            }
        },
        requirements: [['has_vibranium'], ['has_dragonbone']]
    })

    // Summit (Fáze 5 - L_Ender's Cataclysm Titáni)
    event.json('apotheosis:advancement/progression/summit', {
        parent: 'apotheosis:progression/ascent',
        display: {
            icon: { id: 'cataclysm:ignitium_ingot' },
            title: { text: 'World Tier: Summit (Phase 5)' },
            description: { text: 'Phase 5: Obtain an Ancient Metal Ingot and an Ignitium Ingot from the Cataclysm Titans to unlock the Summit World Tier (Epic/Mythic loot, Flawless Gems, Max Eterna 75).' },
            frame: 'goal',
            show_toast: true,
            announce_to_chat: true,
            hidden: false
        },
        criteria: {
            has_ancient_metal: {
                trigger: 'minecraft:inventory_changed',
                conditions: { items: [{ items: 'cataclysm:ancient_metal_ingot' }] }
            },
            has_ignitium: {
                trigger: 'minecraft:inventory_changed',
                conditions: { items: [{ items: 'cataclysm:ignitium_ingot' }] }
            }
        },
        requirements: [['has_ancient_metal'], ['has_ignitium']]
    })

    // Pinnacle (Fáze 6 - Unobtainium & Cursium)
    event.json('apotheosis:advancement/progression/pinnacle', {
        parent: 'apotheosis:progression/summit',
        display: {
            icon: { id: 'allthemodium:unobtainium_ingot' },
            title: { text: 'World Tier: Pinnacle (Phase 6)' },
            description: { text: 'Phase 6: Obtain an Unobtainium Ingot and a Cursium Ingot to unlock the Pinnacle World Tier (Peak Mythic loot, Perfect Gems, Max Eterna 100 & Creative Flight chestplate affixes).' },
            frame: 'challenge',
            show_toast: true,
            announce_to_chat: true,
            hidden: false
        },
        criteria: {
            has_unobtainium: {
                trigger: 'minecraft:inventory_changed',
                conditions: { items: [{ items: 'allthemodium:unobtainium_ingot' }] }
            },
            has_cursium: {
                trigger: 'minecraft:inventory_changed',
                conditions: { items: [{ items: 'cataclysm:cursium_ingot' }] }
            }
        },
        requirements: [['has_unobtainium'], ['has_cursium']]
    })
})
