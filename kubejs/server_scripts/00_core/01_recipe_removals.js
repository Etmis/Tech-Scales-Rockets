// kubejs/server_scripts/00_core/01_recipe_removals.js

ServerEvents.recipes(event => {
    // 0. ZÁKAZ ALLOY PAXELU A VYŘAZENÝCH BATOHOVÝCH UPGRADŮ (Infinity / Omega)
    event.remove({ output: 'allthemodium:alloy_paxel' })
    event.remove({ output: 'sophisticatedbackpacks:infinity_upgrade' })
    event.remove({ output: 'sophisticatedbackpacks:survival_infinity_upgrade' })
    event.remove({ output: 'sophisticatedbackpacks:stack_upgrade_omega_tier' })

    // ========================================================================
    // 1. MEKANISM (MekaSuit, Meka-Tool a jejich moduly)
    // ========================================================================
    const mekaRemovals = [
        'mekanism:meka_tool',
        'mekanism:mekasuit_helmet',
        'mekanism:mekasuit_bodyarmor',
        'mekanism:mekasuit_pants',
        'mekanism:mekasuit_boots',
        'mekanism:modification_station',
        'mekanism:module_base'
    ]
    mekaRemovals.forEach(item => event.remove({ output: item }))
    event.remove({ id: /^mekanism:module_.*/ })
    event.remove({ id: /^mekanism_extras:module_.*/ })

    // ========================================================================
    // 2. L_ENDER'S CATACLYSM (Smazání všech zbraní a štítů, zbroje ZŮSTÁVAJÍ jako 0-stat kosmetika!)
    // ========================================================================
    const cataclysmRemovals = [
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
        'cataclysm:wrath_of_the_desert'
    ]
    cataclysmRemovals.forEach(item => event.remove({ output: item }))
    event.remove({ output: /^cataclysm:black_steel_(sword|pickaxe|axe|shovel|hoe|targe)$/ })
    event.remove({ type: 'cataclysm:weapon_infusion' })

    // ========================================================================
    // 3. ICE AND FIRE (Zbroje a Dragonforge ZŮSTÁVAJÍ, všechny zbraně a nástroje SMAZÁNY!)
    // ========================================================================
    event.remove({ output: /^iceandfire:dragonsteel_.*_(sword|pickaxe|axe|shovel|hoe)$/ })
    event.remove({ output: /^iceandfire:dragonbone_(sword|pickaxe|axe|shovel|hoe|bow).*/ })
    event.remove({ output: /^iceandfire:(silver|copper|myrmex_desert|myrmex_jungle|hippocampus|dread|troll_weapon)_(sword|pickaxe|axe|shovel|hoe|slapper|column|frost|hammer|trunk).*/ })
    event.remove({ output: /^iceandfire:(tide_trident|stymphalian_bird_dagger|amphithere_macuahuitl|phantasmal_blade|ghost_sword|dread_.*_sword|lich_staff)$/ })

    // ========================================================================
    // 4. INDUSTRIAL FOREGOING ČISTKA (Ochrana Apothic, Batohů a Gastronomie)
    // ========================================================================
    const ifRemovals = [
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
        'industrialforegoing:meat_feeder'
    ]
    ifRemovals.forEach(item => event.remove({ output: item }))

    // ========================================================================
    // 5. FLUX NETWORKS (Zákaz všech baterií - povolen jen Mekanism Induction Matrix)
    // ========================================================================
    const fluxBatteries = [
        'fluxnetworks:basic_flux_storage',
        'fluxnetworks:herculean_flux_storage',
        'fluxnetworks:gargantuan_flux_storage'
    ]
    fluxBatteries.forEach(battery => event.remove({ output: battery }))

    // ========================================================================
    // 6. AD ASTRA & GISELLE ADDON (Zákaz rafinerie, cryo freezeru a přímé výroby enchantů/modulů;
    //    QoL přístroje jako Oxygen Can, Fuel Loader a Automation NASA Workbench ZŮSTÁVAJÍ!)
    // ========================================================================
    event.remove({ output: 'ad_astra:fuel_refinery' })
    event.remove({ output: 'ad_astra:cryo_freezer' })
    event.remove({ type: 'ad_astra:refining' })
    event.remove({ type: 'ad_astra:cryo_freezing' })
    event.remove({ mod: 'ad_astra_giselle_addon', output: 'minecraft:enchanted_book' })
    event.remove({ id: /^ad_astra_giselle_addon:.*(book|module|breathing|fire_proof|acid_rain|gravity_normalizing).*/ })

    // ========================================================================
    // 7. ŽELEZNÁ OPONA PRO UNOBTAINIUM (Zákaz tavení, drcení, IF washing a 2x-5x linek)
    // ========================================================================
    event.remove({ output: 'allthemodium:unobtainium_ingot', type: 'minecraft:smelting' })
    event.remove({ output: 'allthemodium:unobtainium_ingot', type: 'minecraft:blasting' })

    const protectedUnobtainiumInputs = [
        'allthemodium:raw_unobtainium',
        'allthemodium:raw_unobtainium_block',
        'allthemodium:unobtainium_ore',
        'allthemodium:unobtainium_slate_ore'
    ]
    protectedUnobtainiumInputs.forEach(item => {
        event.remove({ type: 'mekanism:purifying', input: item })
        event.remove({ type: 'mekanism:injecting', input: item })
        event.remove({ type: 'mekanism:dissolution', input: item })
        event.remove({ type: 'mekanism:enriching', input: item })
        event.remove({ type: 'mekanism:crushing', input: item })
        event.remove({ type: 'minecraft:smelting', input: item })
        event.remove({ type: 'minecraft:blasting', input: item })
        event.remove({ type: 'industrialforegoing:washing_factory', input: item })
        event.remove({ type: 'industrialforegoing:dissolution_chamber', input: item })
    })

    const bannedUnobtainiumIntermediates = [
        'allthemodium:unobtainium_clump',
        'allthemodium:unobtainium_shard',
        'allthemodium:dirty_unobtainium_dust',
        'allthemodium:unobtainium_crystal',
        'allthemodium:unobtainium_dust'
    ]
    bannedUnobtainiumIntermediates.forEach(intermediate => {
        event.remove({ output: intermediate })
    })

    event.remove({ id: /allthemodium:.*unobtainium.*from_dust/ })
    event.remove({ id: /allthemodium:.*unobtainium.*(purif|inject|dissol|enrich|crush|smelt|blast|clump|shard|crystal|slurry|washing)/ })
    event.remove({ id: /mekanism:processing\/unobtainium\/.*/ })
    event.remove({ id: /allthemodium:mek_processing\/unobtainium\/.*/ })
    event.remove({ id: /industrialforegoing:.*unobtainium.*/ })

    // ========================================================================
    // 8. ADVANCED AE (Zákaz Quantum Armor a všech 24 Quantum Armor Upgrade karet
    //    - ochrana Posvátné linie zbrojí, Gastronomie a Fáze 7 Creative Flight!)
    // ========================================================================
    const advAeArmorRemovals = [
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
    advAeArmorRemovals.forEach(item => event.remove({ output: item }))

    // ========================================================================
    // 9. OPRAVA VAROVÁNÍ Z LOGU (Rozbité recepty z módů s prázdnými ingrediencemi)
    // ========================================================================
    const brokenModRecipes = [
        'allthemodium:unobtainium_dust_from_ore_crushing',
        'allthemodium:vibranium_dust_from_ore_crushing',
        'allthemodium:allthemodium_dust_from_ore_crushing',
        'allthemodium:ancient_chiseled_stone_bricks_from_crushing',
        'allthemodium:ancient_cracked_stone_bricks_from_crushing',
        'storagedrawers:personal_key_cofh',
        'apotheosis:book'
    ]
    brokenModRecipes.forEach(recipeId => event.remove({ id: recipeId }))
})
