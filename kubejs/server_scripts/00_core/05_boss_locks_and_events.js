// kubejs/server_scripts/00_core/05_boss_locks_and_events.js

// ============================================================================
// 1. THE HARBINGER LOCK (Requires Pellet of Antimatter instead of Nether Star)
// ============================================================================
ItemEvents.entityInteracted(event => {
    const { player, target, item, level } = event

    if (target.type === 'cataclysm:the_harbinger') {
        if (item.id === 'minecraft:nether_star') {
            player.tell('§cThe Harbinger\'s ancient core does not react to a mere Nether Star. It requires pure Antimatter (Pellet of Antimatter)!')
            event.cancel()
            return
        }

        if (item.id === 'mekanism:pellet_antimatter') {
            if (!target.persistentData.getBoolean('AntimatterActivated')) {
                item.count--
                target.persistentData.putBoolean('AntimatterActivated', true)
                target.mergeNbt('{Is_Act: 1b}')
                level.playSound(null, target.x, target.y, target.z, 'minecraft:entity.wither.spawn', 'hostile', 1.5, 0.5)
                player.tell('§dThe Harbinger\'s core has absorbed the Antimatter! Extermination protocols initialized!')
                event.cancel()
            }
        }
    }
})

// ============================================================================
// 2. ENDER GUARDIAN LOCK (Sleeps in shell until right-clicked with Void Eye)
// ============================================================================
EntityEvents.spawned('cataclysm:ender_guardian', event => {
    const { entity } = event
    if (!entity.persistentData.getBoolean('UnlockedByVoidEye')) {
        entity.mergeNbt('{NoAI: 1b, Invulnerable: 1b}')
    }
})

ItemEvents.entityInteracted(event => {
    const { player, target, item, level } = event

    if (target.type === 'cataclysm:ender_guardian') {
        if (!target.persistentData.getBoolean('UnlockedByVoidEye')) {
            if (item.id === 'cataclysm:void_eye') {
                item.count--
                target.persistentData.putBoolean('UnlockedByVoidEye', true)
                target.mergeNbt('{NoAI: 0b, Invulnerable: 0b}')
                level.playSound(null, target.x, target.y, target.z, 'minecraft:entity.ender_dragon.growl', 'hostile', 1.5, 0.7)
                player.tell('§5The Ender Guardian\'s shell shatters under the power of the cosmic Void Eye!')
                event.cancel()
            } else {
                player.tell('§5The Ender Guardian is sealed in an impenetrable void. You need a modified Void Eye (Phase 5) to awaken it!')
                event.cancel()
            }
        }
    }
})

// ============================================================================
// 3. GARANTOVANÉ 5MINUTOVÉ EFEKTY PRO ALLTHEMODIUM CARROT A APPLE (6000 ticků)
// ============================================================================
ItemEvents.foodEaten(event => {
    const { player, item } = event

    // A) Allthemodium Carrot (Fáze 3): Čistá Saturation na 5 minut
    if (item.id === 'allthemodium:allthemodium_carrot') {
        player.potionEffects.add('minecraft:saturation', 6000, 0, false, true)
    }

    // B) Allthemodium Apple (Fáze 7): Božský God-Mode na 5 minut
    if (item.id === 'allthemodium:allthemodium_apple') {
        player.potionEffects.add('minecraft:resistance', 6000, 3, false, true)       // Resistance IV
        player.potionEffects.add('minecraft:strength', 6000, 4, false, true)         // Strength V
        player.potionEffects.add('minecraft:absorption', 6000, 9, false, true)       // Absorption X
        player.potionEffects.add('minecraft:speed', 6000, 2, false, true)            // Speed III
        player.potionEffects.add('minecraft:haste', 6000, 3, false, true)            // Haste IV
        player.potionEffects.add('minecraft:regeneration', 6000, 3, false, true)     // Regeneration IV
        player.potionEffects.add('minecraft:fire_resistance', 6000, 0, false, true)  // Fire Immunity
    }
})

// ============================================================================
// 4. ODSTRANĚNÍ ZAKÁZANÝCH ZBRANÍ Z MOB A BOSS DROPŮ (IAF & Cataclysm)
// ============================================================================
const bannedWeaponDropRegex = /^(cataclysm:(the_incinerator|tidal_claws|soul_render|the_annihilator|the_immolator|meat_shredder|laser_gatling|wither_assault_shoulder_weapon|void_assault_shoulder_weapon|void_forge|infernal_forge|ancient_spear|astrape|ceraunus|brontes|athame|khopesh|coral_spear|coral_bardiche|gauntlet_of_guard|gauntlet_of_bulwark|gauntlet_of_maelstrom|bulwark_of_the_flame|azure_sea_shield|cursed_bow|wrath_of_the_desert|black_steel_(sword|pickaxe|axe|shovel|hoe|targe))|iceandfire:(troll_weapon_.*|dread_.*_sword|lich_staff|phantasmal_blade|ghost_sword|tide_trident|stymphalian_bird_dagger|amphithere_macuahuitl))$/

EntityEvents.drops(event => {
    event.drops.removeIf(drop => bannedWeaponDropRegex.test(String(drop.item.id)))
})

// ============================================================================
// 5. CHECKLIST #11: POJISTKA PROTI PŘEDČASNÝM VESMÍRNÝM KOVŮM V TRUHLÁCH STRUKTUR
//    (Aplikuje se výhradně při prvním otevření čerstvé worldgen truhly s LootTable!)
// ============================================================================
BlockEvents.rightClicked(event => {
    const { block, level, server } = event
    if (!server || level.clientSide) return
    const data = block.entityData
    if (!data || !data.contains('LootTable')) return

    const dim = String(level.dimension)
    const pos = block.pos

    server.scheduleInTicks(1, () => {
        const openedBlock = level.getBlock(pos)
        const inv = openedBlock ? openedBlock.inventory : null
        if (!inv) return

        const slotCount = typeof inv.getSlots === 'function' ? inv.getSlots() : inv.slots
        for (let i = 0; i < slotCount; i++) {
            let stack = inv.getStackInSlot(i)
            if (!stack || stack.empty) continue
            let id = String(stack.id)

            // Před vesmírem: žádné vesmírné kovy v truhlách
            if (dim === 'minecraft:overworld' || dim === 'minecraft:the_nether' || dim === 'twilightforest:twilight_forest' || dim === 'allthemodium:mining' || dim === 'allthemodium:the_other') {
                if (/^ad_astra:.*(desh|ostrum|calorite).*/.test(id)) {
                    inv.setStackInSlot(i, Item.of('mekanism:ingot_osmium', stack.count))
                }
            }
            // Měsíc & Oběžná dráha Země/Měsíce (Tier 1): žádný Ostrum ani Calorite z dungeonů
            else if (dim === 'ad_astra:moon' || dim === 'ad_astra:earth_orbit' || dim === 'ad_astra:moon_orbit') {
                if (/^ad_astra:.*(ostrum|calorite).*/.test(id)) {
                    inv.setStackInSlot(i, Item.of('ad_astra:desh_ingot', stack.count))
                }
            }
            // Mars (Tier 2): žádný Calorite z dungeonů
            else if (dim === 'ad_astra:mars' || dim === 'ad_astra:mars_orbit') {
                if (/^ad_astra:.*calorite.*/.test(id)) {
                    inv.setStackInSlot(i, Item.of('ad_astra:ostrum_ingot', stack.count))
                }
            }
        }
    })
})

// ============================================================================
// 6. CATACLYSM BOSS LOCKS (Vlna 5A/5B: Ignited Revenant, Maledictus, Monstrosity)
// ============================================================================
EntityEvents.drops('cataclysm:ignited_revenant', event => {
    event.drops.removeIf(drop => drop.item.id === 'cataclysm:burning_ashes')
})

BlockEvents.rightClicked('cataclysm:cursed_tombstone', event => {
    const { player, item } = event
    if (item.id !== 'iceandfire:dragonsteel_ice_ingot') {
        player.tell('§bThe frozen tomb of Maledictus remains sealed! Right-click the tombstone with an Ice Dragonsteel Ingot (from Glacio) to break the seal.')
        event.cancel()
    } else {
        item.count--
        player.tell('§bThe glacial seal shatters under the power of Ice Dragonsteel! Maledictus rises!')
    }
})

EntityEvents.spawned('cataclysm:netherite_monstrosity', event => {
    const { entity } = event
    if (!entity.persistentData.getBoolean('UnlockedByOstrum')) {
        entity.mergeNbt('{NoAI: 1b, Invulnerable: 1b}')
    }
})

ItemEvents.entityInteracted(event => {
    const { player, target, item, level } = event
    if (target.type === 'cataclysm:netherite_monstrosity' && !target.persistentData.getBoolean('UnlockedByOstrum')) {
        if (item.id === 'ad_astra:ostrum_plate') {
            item.count--
            target.persistentData.putBoolean('UnlockedByOstrum', true)
            target.mergeNbt('{NoAI: 0b, Invulnerable: 0b}')
            level.playSound(null, target.x, target.y, target.z, 'minecraft:entity.iron_golem.repair', 'hostile', 1.5, 0.5)
            player.tell('§6The forge awakens! The Netherite Monstrosity absorbed the Ostrum Plate and roars to life!')
            event.cancel()
        } else {
            player.tell('§cThe Netherite Monstrosity is dormant. Right-click it with an Ostrum Plate (from Mars) to ignite its core!')
            event.cancel()
        }
    }
})

// ============================================================================
// 7. TWILIGHT FOREST: OPRAVA DROPŮ PRO MEEF STROGANOFF (Minotaur -> Tomahawk Smeak)
// ============================================================================
EntityEvents.death('twilightforest:minotaur', event => {
    let killer = event.source.player
    let hasKnife = killer && killer.mainHandItem.hasTag('c:tools/knives')
    if (hasKnife || Math.random() < 0.4) {
        event.entity.block.popItem('twilightdelight:raw_tomahawk_smeak')
    }
})
