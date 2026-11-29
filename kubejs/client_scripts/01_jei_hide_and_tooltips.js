// kubejs/client_scripts/01_jei_hide_and_tooltips.js

RecipeViewerEvents.removeEntries('item', event => {
    const hiddenItems = [
        // 0. Zakázaný Alloy Paxel & vyřazené batohové upgrady
        'allthemodium:alloy_paxel',
        'sophisticatedbackpacks:infinity_upgrade',
        'sophisticatedbackpacks:survival_infinity_upgrade',
        'sophisticatedbackpacks:stack_upgrade_omega_tier',

        // 1. Mekanism (MekaSuit, Meka-Tool, Moduly)
        'mekanism:meka_tool',
        'mekanism:mekasuit_helmet',
        'mekanism:mekasuit_bodyarmor',
        'mekanism:mekasuit_pants',
        'mekanism:mekasuit_boots',
        'mekanism:modification_station',
        'mekanism:module_base',

        // 2. L_Ender's Cataclysm (Všechny vedlejší zbraně a štíty)
        'cataclysm:the_incinerator',
        'cataclysm:tidal_claws',
        'cataclysm:soul_render',
        'cataclysm:the_annihilator',
        'cataclysm:the_immolator',
        'cataclysm:meat_shredder',
        'cataclysm:laser_gatling',
        'cataclysm:wither_assault_shoulder_weapon',
        'cataclysm:void_assault_shoulder_weapon',
        'cataclysm:void_forge',
        'cataclysm:infernal_forge',
        'cataclysm:ancient_spear',
        'cataclysm:astrape',
        'cataclysm:ceraunus',
        'cataclysm:brontes',
        'cataclysm:athame',
        'cataclysm:khopesh',
        'cataclysm:coral_spear',
        'cataclysm:coral_bardiche',
        'cataclysm:gauntlet_of_guard',
        'cataclysm:gauntlet_of_bulwark',
        'cataclysm:gauntlet_of_maelstrom',
        'cataclysm:bulwark_of_the_flame',
        'cataclysm:azure_sea_shield',
        'cataclysm:cursed_bow',
        'cataclysm:wrath_of_the_desert',

        // 3. Industrial Foregoing (Infinity výbava + zakázané stroje)
        'industrialforegoing:infinity_drill',
        'industrialforegoing:infinity_saw',
        'industrialforegoing:infinity_hammer',
        'industrialforegoing:infinity_trident',
        'industrialforegoing:infinity_nuke',
        'industrialforegoing:infinity_backpack',
        'industrialforegoing:infinity_launcher',
        'industrialforegoing:enchantment_factory',
        'industrialforegoing:enchantment_applicator',
        'industrialforegoing:enchantment_extractor',
        'industrialforegoing:mob_duplicator',
        'industrialforegoing:meat_feeder',

        // 4. Ad Astra (Palivo a ropné rafinerie smazány)
        'ad_astra:fuel_refinery',
        'ad_astra:cryo_freezer',

        // 5. Flux Networks (Zákaz Flux Storage baterií)
        'fluxnetworks:basic_flux_storage',
        'fluxnetworks:herculean_flux_storage',
        'fluxnetworks:gargantuan_flux_storage',

        // 6. Advanced AE (Zákaz Quantum Armor a všech 24 Quantum Armor Upgrade karet)
        'advanced_ae:quantum_helmet',
        'advanced_ae:quantum_chestplate',
        'advanced_ae:quantum_leggings',
        'advanced_ae:quantum_boots',
        'advanced_ae:quantum_alloy_plate',
        'advanced_ae:quantum_upgrade_base',
        'advanced_ae:attack_speed_card',
        'advanced_ae:auto_feeding_card',
        'advanced_ae:auto_stock_card',
        'advanced_ae:camo_card',
        'advanced_ae:evasion_card',
        'advanced_ae:flight_card',
        'advanced_ae:flight_drift_card',
        'advanced_ae:hp_buffer_card',
        'advanced_ae:jump_height_card',
        'advanced_ae:lava_immunity_card',
        'advanced_ae:luck_card',
        'advanced_ae:magnet_card',
        'advanced_ae:night_vision_card',
        'advanced_ae:pick_craft_card',
        'advanced_ae:portable_workbench_card',
        'advanced_ae:reach_card',
        'advanced_ae:recharging_card',
        'advanced_ae:regeneration_card',
        'advanced_ae:sprint_speed_card',
        'advanced_ae:step_assist_card',
        'advanced_ae:strength_card',
        'advanced_ae:swim_speed_card',
        'advanced_ae:walk_speed_card',
        'advanced_ae:water_breathing_card'
    ]

    hiddenItems.forEach(item => event.remove(item))

    // Skrytí Black Steel zbraní/nástrojů z Cataclysmu (ingoty a bloky zůstávají!)
    event.remove(/^cataclysm:black_steel_(sword|pickaxe|axe|shovel|hoe|targe)$/)

    // Skrytí všech Mekanism modulů
    event.remove(/^mekanism:module_.*/)
    event.remove(/^mekanism_extras:module_.*/)

    // Ice and Fire: Skrytí všech zbraní a nástrojů (Ingoty, Zbroje a Dragonforge ZŮSTÁVAJÍ!)
    event.remove(/^iceandfire:dragonsteel_.*_(sword|pickaxe|axe|shovel|hoe)$/)
    event.remove(/^iceandfire:dragonbone_(sword|pickaxe|axe|shovel|hoe|bow).*/)
    event.remove(/^iceandfire:(silver|copper|myrmex_desert|myrmex_jungle|hippocampus|dread|troll_weapon)_(sword|pickaxe|axe|shovel|hoe|slapper|column|frost|hammer|trunk).*/)
    event.remove(/^iceandfire:(tide_trident|stymphalian_bird_dagger|amphithere_macuahuitl|phantasmal_blade|ghost_sword|dread_.*_sword|lich_staff)$/)
})

RecipeViewerEvents.removeCategories(event => {
    event.remove('emi:tag')
    event.remove('twilightforest:uncrafting')
    event.remove('cataclysm:weapon_infusion')
    event.remove('ae2:p2p_attunement')
    event.remove('minecraft:tag_recipes/item')
    event.remove('minecraft:tag_recipes/block')
})

ItemEvents.modifyTooltips(event => {
    const cosmeticArmors = [
        /^iceandfire:armor_.*_(helmet|chestplate|leggings|boots)$/,
        /^iceandfire:tide_.*_(helmet|chestplate|leggings|boots)$/,
        /^iceandfire:dragonsteel_.*_(helmet|chestplate|leggings|boots)$/,
        /^iceandfire:(deathworm|myrmex_desert|myrmex_jungle|sheep)_.*(helmet|chestplate|leggings|boots)$/,
        'iceandfire:blindfold',
        'iceandfire:earplugs',
        'cataclysm:ignitium_helmet',
        'cataclysm:ignitium_chestplate',
        'cataclysm:ignitium_elytra_chestplate',
        'cataclysm:ignitium_leggings',
        'cataclysm:ignitium_boots',
        'cataclysm:cursium_helmet',
        'cataclysm:cursium_chestplate',
        'cataclysm:cursium_leggings',
        'cataclysm:cursium_boots',
        'cataclysm:bone_reptile_helmet',
        'cataclysm:bone_reptile_chestplate',
        'cataclysm:monstrous_helm',
        'cataclysm:bloom_stone_pauldrons'
    ]
    cosmeticArmors.forEach(armor => {
        event.add(armor, [
            Text.of('§d★ Cosmetic Trophy Armor (0 Defense)'),
            Text.of('§7Equip in Cosmetic Armor Reworked slots!')
        ])
    })
})
