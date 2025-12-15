// ========================================
// ETERNAL GRIND - Item Data
// ========================================

const ItemData = {
    // Item types and their slots
    ITEM_TYPES: {
        weapon: { slot: 'weapon', icon: '⚔️' },
        helmet: { slot: 'helmet', icon: '🪖' },
        armor: { slot: 'armor', icon: '🛡️' },
        gloves: { slot: 'gloves', icon: '🧤' },
        boots: { slot: 'boots', icon: '👢' },
        ring: { slot: 'ring', icon: '💍' },
        amulet: { slot: 'amulet', icon: '📿' }
    },

    // Weapon subtypes
    WEAPON_TYPES: {
        sword: { icon: '🗡️', damageType: 'physical', speedMod: 1.0 },
        axe: { icon: '🪓', damageType: 'physical', speedMod: 0.8 },
        staff: { icon: '🪄', damageType: 'magical', speedMod: 1.2 },
        bow: { icon: '🏹', damageType: 'physical', speedMod: 1.1 },
        dagger: { icon: '🔪', damageType: 'physical', speedMod: 1.4 },
        wand: { icon: '✨', damageType: 'magical', speedMod: 1.3 },
        hammer: { icon: '🔨', damageType: 'physical', speedMod: 0.7 },
        scythe: { icon: '⚰️', damageType: 'dark', speedMod: 0.9 }
    },

    // Base item templates
    ITEM_BASES: {
        // Weapons
        weapons: {
            sword: [
                { name: 'Iron Sword', tier: 1, baseDamage: [8, 12] },
                { name: 'Steel Blade', tier: 2, baseDamage: [15, 22] },
                { name: 'Mithril Saber', tier: 3, baseDamage: [28, 40] },
                { name: 'Adamantite Edge', tier: 4, baseDamage: [50, 70] },
                { name: 'Dragon Slayer', tier: 5, baseDamage: [90, 120] },
                { name: 'Celestial Blade', tier: 6, baseDamage: [160, 210] },
                { name: 'Void Reaver', tier: 7, baseDamage: [280, 370] }
            ],
            axe: [
                { name: 'Woodcutter Axe', tier: 1, baseDamage: [10, 16] },
                { name: 'Battle Axe', tier: 2, baseDamage: [20, 30] },
                { name: 'Executioner', tier: 3, baseDamage: [38, 55] },
                { name: 'Berserker Cleaver', tier: 4, baseDamage: [68, 95] },
                { name: 'Worldsplitter', tier: 5, baseDamage: [120, 165] },
                { name: 'Titan\'s Fury', tier: 6, baseDamage: [210, 290] },
                { name: 'Apocalypse', tier: 7, baseDamage: [370, 500] }
            ],
            staff: [
                { name: 'Apprentice Staff', tier: 1, baseDamage: [6, 10], magicDamage: [4, 8] },
                { name: 'Wizard\'s Rod', tier: 2, baseDamage: [12, 18], magicDamage: [10, 16] },
                { name: 'Arcane Focus', tier: 3, baseDamage: [22, 32], magicDamage: [20, 30] },
                { name: 'Staff of Elements', tier: 4, baseDamage: [40, 56], magicDamage: [38, 52] },
                { name: 'Sorcerer\'s Bane', tier: 5, baseDamage: [72, 100], magicDamage: [68, 95] },
                { name: 'Astral Conduit', tier: 6, baseDamage: [130, 175], magicDamage: [125, 170] },
                { name: 'Infinity', tier: 7, baseDamage: [230, 310], magicDamage: [220, 300] }
            ],
            bow: [
                { name: 'Hunting Bow', tier: 1, baseDamage: [7, 11] },
                { name: 'Composite Bow', tier: 2, baseDamage: [14, 20] },
                { name: 'Elven Longbow', tier: 3, baseDamage: [26, 36] },
                { name: 'Windrunner', tier: 4, baseDamage: [46, 64] },
                { name: 'Hawkeye', tier: 5, baseDamage: [82, 115] },
                { name: 'Celestial Arc', tier: 6, baseDamage: [150, 200] },
                { name: 'Starfall', tier: 7, baseDamage: [265, 355] }
            ],
            dagger: [
                { name: 'Rusty Shiv', tier: 1, baseDamage: [5, 8] },
                { name: 'Steel Dagger', tier: 2, baseDamage: [10, 15] },
                { name: 'Assassin\'s Blade', tier: 3, baseDamage: [18, 26] },
                { name: 'Shadowfang', tier: 4, baseDamage: [32, 46] },
                { name: 'Heartseeker', tier: 5, baseDamage: [58, 82] },
                { name: 'Soulrender', tier: 6, baseDamage: [105, 145] },
                { name: 'Oblivion', tier: 7, baseDamage: [185, 260] }
            ]
        },

        // Armor pieces
        helmets: [
            { name: 'Leather Cap', tier: 1, baseDefense: 3 },
            { name: 'Iron Helm', tier: 2, baseDefense: 8 },
            { name: 'Steel Helmet', tier: 3, baseDefense: 16 },
            { name: 'Mithril Crown', tier: 4, baseDefense: 28 },
            { name: 'Dragon Visage', tier: 5, baseDefense: 48 },
            { name: 'Titan\'s Gaze', tier: 6, baseDefense: 80 },
            { name: 'Crown of Eternity', tier: 7, baseDefense: 135 }
        ],
        armors: [
            { name: 'Cloth Robe', tier: 1, baseDefense: 5 },
            { name: 'Leather Armor', tier: 2, baseDefense: 12 },
            { name: 'Chain Mail', tier: 3, baseDefense: 24 },
            { name: 'Plate Armor', tier: 4, baseDefense: 45 },
            { name: 'Dragon Scale', tier: 5, baseDefense: 78 },
            { name: 'Titan\'s Embrace', tier: 6, baseDefense: 130 },
            { name: 'Void Armor', tier: 7, baseDefense: 220 }
        ],
        gloves: [
            { name: 'Cloth Gloves', tier: 1, baseDefense: 2 },
            { name: 'Leather Bracers', tier: 2, baseDefense: 5 },
            { name: 'Steel Gauntlets', tier: 3, baseDefense: 10 },
            { name: 'Mithril Grips', tier: 4, baseDefense: 18 },
            { name: 'Dragon Claws', tier: 5, baseDefense: 32 },
            { name: 'Titan\'s Hands', tier: 6, baseDefense: 55 },
            { name: 'Ethereal Touch', tier: 7, baseDefense: 95 }
        ],
        boots: [
            { name: 'Sandals', tier: 1, baseDefense: 2 },
            { name: 'Leather Boots', tier: 2, baseDefense: 5 },
            { name: 'Steel Greaves', tier: 3, baseDefense: 10 },
            { name: 'Mithril Treads', tier: 4, baseDefense: 18 },
            { name: 'Dragon Stride', tier: 5, baseDefense: 32 },
            { name: 'Titan\'s March', tier: 6, baseDefense: 55 },
            { name: 'Void Walkers', tier: 7, baseDefense: 95 }
        ],
        rings: [
            { name: 'Copper Ring', tier: 1 },
            { name: 'Silver Band', tier: 2 },
            { name: 'Gold Ring', tier: 3 },
            { name: 'Enchanted Loop', tier: 4 },
            { name: 'Dragon Eye', tier: 5 },
            { name: 'Titan\'s Seal', tier: 6 },
            { name: 'Ring of Infinity', tier: 7 }
        ],
        amulets: [
            { name: 'Wooden Pendant', tier: 1 },
            { name: 'Silver Charm', tier: 2 },
            { name: 'Gold Medallion', tier: 3 },
            { name: 'Arcane Talisman', tier: 4 },
            { name: 'Dragon Heart', tier: 5 },
            { name: 'Titan\'s Soul', tier: 6 },
            { name: 'Eternity Amulet', tier: 7 }
        ]
    },

    // Possible stat affixes
    STAT_AFFIXES: {
        prefixes: [
            { name: 'Mighty', stat: 'strength', minValue: 3, maxValue: 15, perTier: 5 },
            { name: 'Sturdy', stat: 'vitality', minValue: 3, maxValue: 15, perTier: 5 },
            { name: 'Swift', stat: 'agility', minValue: 3, maxValue: 15, perTier: 5 },
            { name: 'Wise', stat: 'intelligence', minValue: 3, maxValue: 15, perTier: 5 },
            { name: 'Savage', stat: 'critChance', minValue: 1, maxValue: 8, perTier: 2 },
            { name: 'Brutal', stat: 'critDamage', minValue: 5, maxValue: 30, perTier: 8 },
            { name: 'Vampiric', stat: 'lifeSteal', minValue: 1, maxValue: 5, perTier: 1 },
            { name: 'Arcane', stat: 'magicPower', minValue: 5, maxValue: 25, perTier: 7 },
            { name: 'Fortified', stat: 'defense', minValue: 3, maxValue: 20, perTier: 5 },
            { name: 'Resilient', stat: 'maxHp', minValue: 10, maxValue: 100, perTier: 25 }
        ],
        suffixes: [
            { name: 'of Power', stat: 'attackPower', minValue: 5, maxValue: 30, perTier: 8 },
            { name: 'of the Bear', stat: 'maxHp', minValue: 15, maxValue: 120, perTier: 30 },
            { name: 'of the Fox', stat: 'evasion', minValue: 1, maxValue: 8, perTier: 2 },
            { name: 'of the Owl', stat: 'maxMana', minValue: 10, maxValue: 80, perTier: 20 },
            { name: 'of Speed', stat: 'attackSpeed', minValue: 3, maxValue: 15, perTier: 4 },
            { name: 'of Regeneration', stat: 'hpRegen', minValue: 1, maxValue: 10, perTier: 3 },
            { name: 'of Clarity', stat: 'manaRegen', minValue: 1, maxValue: 8, perTier: 2 },
            { name: 'of Slaying', stat: 'bonusDamage', minValue: 3, maxValue: 20, perTier: 5 },
            { name: 'of Protection', stat: 'damageReduction', minValue: 1, maxValue: 8, perTier: 2 },
            { name: 'of Fortune', stat: 'goldFind', minValue: 5, maxValue: 30, perTier: 8 }
        ]
    },

    // Special item effects
    SPECIAL_EFFECTS: [
        { name: 'Burning', description: 'Burns enemies for 3% HP over 3 seconds', chance: 15 },
        { name: 'Freezing', description: '10% chance to freeze enemies for 1 second', chance: 10 },
        { name: 'Lightning', description: 'Chains lightning to nearby enemies', chance: 8 },
        { name: 'Poisonous', description: 'Poisons enemies, dealing damage over time', chance: 12 },
        { name: 'Healing', description: 'Heals 2% HP on hit', chance: 10 },
        { name: 'Mana Siphon', description: 'Restores 1% mana on hit', chance: 10 },
        { name: 'Executioner', description: '+50% damage to enemies below 30% HP', chance: 5 },
        { name: 'Berserker', description: '+20% damage when below 50% HP', chance: 8 }
    ],

    // Set items
    ITEM_SETS: {
        dragonSlayer: {
            name: 'Dragon Slayer',
            pieces: ['helmet', 'armor', 'gloves', 'boots', 'weapon'],
            bonuses: {
                2: { stat: 'strength', value: 20 },
                3: { stat: 'critChance', value: 10 },
                4: { stat: 'attackPower', value: 50 },
                5: { special: 'Dragon\'s Fury: +100% damage to bosses' }
            }
        },
        archmage: {
            name: 'Archmage',
            pieces: ['helmet', 'armor', 'gloves', 'boots', 'weapon'],
            bonuses: {
                2: { stat: 'intelligence', value: 20 },
                3: { stat: 'maxMana', value: 100 },
                4: { stat: 'magicPower', value: 50 },
                5: { special: 'Arcane Mastery: Skills cost 30% less mana' }
            }
        },
        shadowDancer: {
            name: 'Shadow Dancer',
            pieces: ['helmet', 'armor', 'gloves', 'boots', 'ring'],
            bonuses: {
                2: { stat: 'agility', value: 20 },
                3: { stat: 'evasion', value: 15 },
                4: { stat: 'critDamage', value: 75 },
                5: { special: 'Shadow Step: 20% chance to dodge any attack' }
            }
        },
        titanGuard: {
            name: 'Titan\'s Guard',
            pieces: ['helmet', 'armor', 'gloves', 'boots', 'amulet'],
            bonuses: {
                2: { stat: 'vitality', value: 25 },
                3: { stat: 'defense', value: 50 },
                4: { stat: 'maxHp', value: 500 },
                5: { special: 'Titan\'s Endurance: Reduce all damage taken by 15%' }
            }
        }
    },

    // Consumables
    CONSUMABLES: {
        healthPotion: {
            name: 'Health Potion',
            icon: '🧪',
            description: 'Restores 30% of max HP',
            effect: { type: 'heal', value: 0.3 },
            price: 50
        },
        manaPotion: {
            name: 'Mana Potion',
            icon: '🧪',
            description: 'Restores 30% of max Mana',
            effect: { type: 'mana', value: 0.3 },
            price: 50
        },
        elixirOfPower: {
            name: 'Elixir of Power',
            icon: '⚗️',
            description: '+20% damage for 60 seconds',
            effect: { type: 'buff', stat: 'damage', value: 0.2, duration: 60 },
            price: 200
        },
        elixirOfDefense: {
            name: 'Elixir of Defense',
            icon: '⚗️',
            description: '+20% defense for 60 seconds',
            effect: { type: 'buff', stat: 'defense', value: 0.2, duration: 60 },
            price: 200
        },
        scrollOfTeleport: {
            name: 'Scroll of Teleport',
            icon: '📜',
            description: 'Instantly teleport to any unlocked zone',
            effect: { type: 'teleport' },
            price: 100
        }
    }
};

// Item generation functions
const ItemGenerator = {
    // Generate a random item
    generateItem: (tier = 1, forcedRarity = null) => {
        const rarity = forcedRarity || ItemGenerator.rollRarity();
        const itemType = Utils.randomElement(Object.keys(ItemData.ITEM_TYPES));

        return ItemGenerator.generateItemOfType(itemType, tier, rarity);
    },

    // Generate item of specific type
    generateItemOfType: (type, tier, rarity) => {
        let baseItem;
        let weaponType = null;

        // Get base item
        if (type === 'weapon') {
            weaponType = Utils.randomElement(Object.keys(ItemData.WEAPON_TYPES));
            const weaponBases = ItemData.ITEM_BASES.weapons[weaponType] || ItemData.ITEM_BASES.weapons.sword;
            baseItem = ItemGenerator.getItemForTier(weaponBases, tier);
        } else {
            const basesKey = type + 's';
            const bases = ItemData.ITEM_BASES[basesKey];
            if (bases) {
                baseItem = ItemGenerator.getItemForTier(bases, tier);
            } else {
                baseItem = { name: 'Unknown Item', tier: 1 };
            }
        }

        // Generate stats
        const stats = ItemGenerator.generateStats(type, tier, rarity, weaponType, baseItem);

        // Roll affixes
        const affixes = ItemGenerator.rollAffixes(tier, rarity);

        // Apply affix stats
        affixes.forEach(affix => {
            const value = Utils.random(
                affix.minValue + (tier - 1) * affix.perTier,
                affix.maxValue + (tier - 1) * affix.perTier
            );
            const scaledValue = Math.floor(value * CONSTANTS.RARITY_STAT_MULTIPLIER[rarity]);
            stats[affix.stat] = (stats[affix.stat] || 0) + scaledValue;
        });

        // Build item name
        const prefix = affixes.find(a => ItemData.STAT_AFFIXES.prefixes.includes(a));
        const suffix = affixes.find(a => ItemData.STAT_AFFIXES.suffixes.includes(a));
        let name = baseItem.name;
        if (prefix) name = prefix.name + ' ' + name;
        if (suffix) name = name + ' ' + suffix.name;

        // Roll special effect for legendary+ items
        let specialEffect = null;
        if (['legendary', 'mythic', 'divine'].includes(rarity)) {
            specialEffect = Utils.randomElement(ItemData.SPECIAL_EFFECTS);
        }

        // Get icon
        let icon = ItemData.ITEM_TYPES[type].icon;
        if (weaponType) {
            icon = ItemData.WEAPON_TYPES[weaponType].icon;
        }

        return {
            id: Utils.generateId(),
            name,
            type,
            weaponType,
            tier,
            rarity,
            stats,
            specialEffect,
            icon,
            level: Math.max(1, (tier - 1) * 10 + Utils.random(1, 10)),
            sellPrice: ItemGenerator.calculateSellPrice(tier, rarity)
        };
    },

    // Get appropriate base item for tier
    getItemForTier: (bases, tier) => {
        const clampedTier = Utils.clamp(tier, 1, bases.length);
        return { ...bases[clampedTier - 1] };
    },

    // Generate base stats
    generateStats: (type, tier, rarity, weaponType, baseItem) => {
        const stats = {};
        const multiplier = CONSTANTS.RARITY_STAT_MULTIPLIER[rarity];

        if (type === 'weapon') {
            if (baseItem.baseDamage) {
                stats.minDamage = Math.floor(baseItem.baseDamage[0] * multiplier);
                stats.maxDamage = Math.floor(baseItem.baseDamage[1] * multiplier);
            }
            if (baseItem.magicDamage) {
                stats.minMagicDamage = Math.floor(baseItem.magicDamage[0] * multiplier);
                stats.maxMagicDamage = Math.floor(baseItem.magicDamage[1] * multiplier);
            }
            if (weaponType) {
                stats.attackSpeed = ItemData.WEAPON_TYPES[weaponType].speedMod;
            }
        } else {
            if (baseItem.baseDefense) {
                stats.defense = Math.floor(baseItem.baseDefense * multiplier);
            }
        }

        return stats;
    },

    // Roll rarity
    rollRarity: (bonusLuck = 0) => {
        const rarities = Object.keys(CONSTANTS.RARITY_WEIGHTS);
        const weights = rarities.map(r => {
            let weight = CONSTANTS.RARITY_WEIGHTS[r];
            // Luck increases chance of rare+ items
            if (r !== 'common') {
                weight *= (1 + bonusLuck / 100);
            }
            return weight;
        });
        return Utils.weightedRandom(rarities, weights);
    },

    // Roll affixes based on rarity
    rollAffixes: (tier, rarity) => {
        const affixes = [];
        const numAffixes = {
            common: 0,
            uncommon: 1,
            rare: 2,
            epic: 3,
            legendary: 4,
            mythic: 5,
            divine: 6
        }[rarity] || 0;

        const availablePrefixes = [...ItemData.STAT_AFFIXES.prefixes];
        const availableSuffixes = [...ItemData.STAT_AFFIXES.suffixes];

        for (let i = 0; i < numAffixes; i++) {
            // Alternate between prefix and suffix
            if (i % 2 === 0 && availablePrefixes.length > 0) {
                const index = Utils.random(0, availablePrefixes.length - 1);
                affixes.push(availablePrefixes.splice(index, 1)[0]);
            } else if (availableSuffixes.length > 0) {
                const index = Utils.random(0, availableSuffixes.length - 1);
                affixes.push(availableSuffixes.splice(index, 1)[0]);
            }
        }

        return affixes;
    },

    // Calculate sell price
    calculateSellPrice: (tier, rarity) => {
        const basePrices = { 1: 10, 2: 50, 3: 150, 4: 400, 5: 1000, 6: 2500, 7: 6000 };
        const rarityMultipliers = {
            common: 1,
            uncommon: 2,
            rare: 5,
            epic: 12,
            legendary: 30,
            mythic: 80,
            divine: 200
        };
        return Math.floor((basePrices[tier] || 10) * (rarityMultipliers[rarity] || 1));
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ItemData, ItemGenerator };
}
