// ========================================
// ETERNAL GRIND - Enemy Data
// ========================================

const EnemyData = {
    // Enemy types
    ENEMY_TYPES: {
        normal: { hpMod: 1, damageMod: 1, expMod: 1, goldMod: 1 },
        elite: { hpMod: 3, damageMod: 1.5, expMod: 3, goldMod: 3 },
        champion: { hpMod: 5, damageMod: 2, expMod: 5, goldMod: 5 },
        boss: { hpMod: 20, damageMod: 2.5, expMod: 20, goldMod: 20 },
        worldBoss: { hpMod: 100, damageMod: 3, expMod: 100, goldMod: 100 }
    },

    // Regular enemies by zone
    ENEMIES: {
        // Zone 1: Verdant Forest (Level 1-10)
        verdantForest: [
            {
                id: 'slime',
                name: 'Forest Slime',
                icon: '🟢',
                baseHp: 30,
                baseDamage: [5, 8],
                defense: 2,
                baseExp: 10,
                baseGold: 5,
                attacks: ['tackle', 'split'],
                dropTable: { tier: 1, bonusChance: 0 }
            },
            {
                id: 'goblin',
                name: 'Goblin Scout',
                icon: '👺',
                baseHp: 40,
                baseDamage: [8, 12],
                defense: 5,
                baseExp: 15,
                baseGold: 8,
                attacks: ['stab', 'throwRock'],
                dropTable: { tier: 1, bonusChance: 5 }
            },
            {
                id: 'wolf',
                name: 'Timber Wolf',
                icon: '🐺',
                baseHp: 50,
                baseDamage: [10, 15],
                defense: 3,
                baseExp: 20,
                baseGold: 10,
                attacks: ['bite', 'howl', 'pounce'],
                dropTable: { tier: 1, bonusChance: 10 }
            },
            {
                id: 'treant',
                name: 'Young Treant',
                icon: '🌳',
                baseHp: 80,
                baseDamage: [12, 18],
                defense: 10,
                baseExp: 30,
                baseGold: 15,
                attacks: ['smash', 'rootGrab'],
                dropTable: { tier: 1, bonusChance: 15 }
            }
        ],

        // Zone 2: Dark Caves (Level 10-20)
        darkCaves: [
            {
                id: 'bat',
                name: 'Giant Bat',
                icon: '🦇',
                baseHp: 60,
                baseDamage: [15, 22],
                defense: 8,
                baseExp: 35,
                baseGold: 18,
                attacks: ['bite', 'sonicScreech'],
                dropTable: { tier: 2, bonusChance: 0 }
            },
            {
                id: 'spider',
                name: 'Cave Spider',
                icon: '🕷️',
                baseHp: 70,
                baseDamage: [18, 25],
                defense: 10,
                baseExp: 45,
                baseGold: 22,
                attacks: ['bite', 'webShot', 'venomSpit'],
                dropTable: { tier: 2, bonusChance: 5 }
            },
            {
                id: 'kobold',
                name: 'Kobold Warrior',
                icon: '🐲',
                baseHp: 90,
                baseDamage: [22, 30],
                defense: 15,
                baseExp: 55,
                baseGold: 28,
                attacks: ['slash', 'shieldBash', 'rally'],
                dropTable: { tier: 2, bonusChance: 10 }
            },
            {
                id: 'golem',
                name: 'Stone Golem',
                icon: '🗿',
                baseHp: 150,
                baseDamage: [25, 35],
                defense: 30,
                baseExp: 80,
                baseGold: 40,
                attacks: ['smash', 'groundPound', 'rockThrow'],
                dropTable: { tier: 2, bonusChance: 15 }
            }
        ],

        // Zone 3: Scorched Desert (Level 20-30)
        scorchedDesert: [
            {
                id: 'scorpion',
                name: 'Giant Scorpion',
                icon: '🦂',
                baseHp: 120,
                baseDamage: [30, 42],
                defense: 20,
                baseExp: 100,
                baseGold: 50,
                attacks: ['sting', 'claw', 'burrow'],
                dropTable: { tier: 3, bonusChance: 0 }
            },
            {
                id: 'mummy',
                name: 'Desert Mummy',
                icon: '🧟',
                baseHp: 140,
                baseDamage: [35, 48],
                defense: 25,
                baseExp: 120,
                baseGold: 60,
                attacks: ['curse', 'grab', 'sandstorm'],
                dropTable: { tier: 3, bonusChance: 5 }
            },
            {
                id: 'djinn',
                name: 'Sand Djinn',
                icon: '🧞',
                baseHp: 160,
                baseDamage: [40, 55],
                defense: 18,
                baseExp: 150,
                baseGold: 75,
                attacks: ['fireball', 'sandBlast', 'mirage'],
                dropTable: { tier: 3, bonusChance: 10 }
            },
            {
                id: 'sphinx',
                name: 'Lesser Sphinx',
                icon: '🦁',
                baseHp: 200,
                baseDamage: [45, 62],
                defense: 35,
                baseExp: 200,
                baseGold: 100,
                attacks: ['pounce', 'riddleCurse', 'wingGust'],
                dropTable: { tier: 3, bonusChance: 15 }
            }
        ],

        // Zone 4: Frozen Peaks (Level 30-40)
        frozenPeaks: [
            {
                id: 'yeti',
                name: 'Mountain Yeti',
                icon: '🦍',
                baseHp: 250,
                baseDamage: [55, 75],
                defense: 40,
                baseExp: 250,
                baseGold: 125,
                attacks: ['smash', 'iceBreath', 'charge'],
                dropTable: { tier: 4, bonusChance: 0 }
            },
            {
                id: 'iceElemental',
                name: 'Ice Elemental',
                icon: '❄️',
                baseHp: 280,
                baseDamage: [60, 82],
                defense: 35,
                baseExp: 300,
                baseGold: 150,
                attacks: ['iceSpike', 'frostNova', 'freeze'],
                dropTable: { tier: 4, bonusChance: 5 }
            },
            {
                id: 'frostGiant',
                name: 'Frost Giant',
                icon: '🧊',
                baseHp: 350,
                baseDamage: [70, 95],
                defense: 50,
                baseExp: 400,
                baseGold: 200,
                attacks: ['clubSmash', 'iceStorm', 'avalanche'],
                dropTable: { tier: 4, bonusChance: 10 }
            },
            {
                id: 'iceDrake',
                name: 'Ice Drake',
                icon: '🐉',
                baseHp: 400,
                baseDamage: [80, 110],
                defense: 45,
                baseExp: 500,
                baseGold: 250,
                attacks: ['bite', 'frostBreath', 'tailSwipe', 'iceStorm'],
                dropTable: { tier: 4, bonusChance: 15 }
            }
        ],

        // Zone 5: Volcanic Depths (Level 40-50)
        volcanicDepths: [
            {
                id: 'fireElemental',
                name: 'Fire Elemental',
                icon: '🔥',
                baseHp: 400,
                baseDamage: [90, 120],
                defense: 50,
                baseExp: 600,
                baseGold: 300,
                attacks: ['fireball', 'flameWave', 'explosion'],
                dropTable: { tier: 5, bonusChance: 0 }
            },
            {
                id: 'hellhound',
                name: 'Hellhound',
                icon: '🐕',
                baseHp: 450,
                baseDamage: [100, 135],
                defense: 45,
                baseExp: 700,
                baseGold: 350,
                attacks: ['bite', 'fireBreath', 'infernalHowl'],
                dropTable: { tier: 5, bonusChance: 5 }
            },
            {
                id: 'lavaBeast',
                name: 'Lava Beast',
                icon: '🌋',
                baseHp: 550,
                baseDamage: [115, 155],
                defense: 60,
                baseExp: 850,
                baseGold: 425,
                attacks: ['lavaSmash', 'eruption', 'magmaPool'],
                dropTable: { tier: 5, bonusChance: 10 }
            },
            {
                id: 'demonKnight',
                name: 'Demon Knight',
                icon: '👹',
                baseHp: 650,
                baseDamage: [130, 175],
                defense: 70,
                baseExp: 1000,
                baseGold: 500,
                attacks: ['demonSlash', 'hellfire', 'darkCharge', 'summonImps'],
                dropTable: { tier: 5, bonusChance: 15 }
            }
        ],

        // Zone 6: Shadow Realm (Level 50-60)
        shadowRealm: [
            {
                id: 'shadowWraith',
                name: 'Shadow Wraith',
                icon: '👻',
                baseHp: 600,
                baseDamage: [140, 190],
                defense: 55,
                baseExp: 1200,
                baseGold: 600,
                attacks: ['shadowBolt', 'lifeDrain', 'fadeAway'],
                dropTable: { tier: 6, bonusChance: 0 }
            },
            {
                id: 'voidStalker',
                name: 'Void Stalker',
                icon: '🕳️',
                baseHp: 700,
                baseDamage: [160, 215],
                defense: 60,
                baseExp: 1400,
                baseGold: 700,
                attacks: ['voidStrike', 'dimensionalRift', 'consume'],
                dropTable: { tier: 6, bonusChance: 5 }
            },
            {
                id: 'dreadKnight',
                name: 'Dread Knight',
                icon: '⚔️',
                baseHp: 850,
                baseDamage: [180, 245],
                defense: 80,
                baseExp: 1700,
                baseGold: 850,
                attacks: ['dreadSlash', 'terrorAura', 'deathCoil', 'summonUndead'],
                dropTable: { tier: 6, bonusChance: 10 }
            },
            {
                id: 'shadowDragon',
                name: 'Shadow Dragon',
                icon: '🐲',
                baseHp: 1000,
                baseDamage: [200, 275],
                defense: 75,
                baseExp: 2000,
                baseGold: 1000,
                attacks: ['shadowBreath', 'darkClaw', 'voidStorm', 'terrorWing'],
                dropTable: { tier: 6, bonusChance: 15 }
            }
        ],

        // Zone 7: Celestial Spire (Level 60-70+)
        celestialSpire: [
            {
                id: 'celestialGuardian',
                name: 'Celestial Guardian',
                icon: '👼',
                baseHp: 1000,
                baseDamage: [220, 300],
                defense: 90,
                baseExp: 2500,
                baseGold: 1250,
                attacks: ['holySmite', 'divineShield', 'judgment'],
                dropTable: { tier: 7, bonusChance: 0 }
            },
            {
                id: 'starborn',
                name: 'Starborn Entity',
                icon: '⭐',
                baseHp: 1200,
                baseDamage: [250, 340],
                defense: 85,
                baseExp: 3000,
                baseGold: 1500,
                attacks: ['starfall', 'cosmicBeam', 'novaBlast'],
                dropTable: { tier: 7, bonusChance: 5 }
            },
            {
                id: 'voidLord',
                name: 'Void Lord',
                icon: '🌑',
                baseHp: 1500,
                baseDamage: [280, 380],
                defense: 100,
                baseExp: 3500,
                baseGold: 1750,
                attacks: ['voidBlast', 'realityTear', 'consume', 'summonVoidlings'],
                dropTable: { tier: 7, bonusChance: 10 }
            },
            {
                id: 'ancientTitan',
                name: 'Ancient Titan',
                icon: '🗿',
                baseHp: 2000,
                baseDamage: [320, 440],
                defense: 120,
                baseExp: 5000,
                baseGold: 2500,
                attacks: ['titanSmash', 'cosmicStorm', 'worldBreaker', 'divineWrath'],
                dropTable: { tier: 7, bonusChance: 20 }
            }
        ]
    },

    // Boss enemies
    BOSSES: {
        // Zone bosses
        forestKing: {
            id: 'forestKing',
            name: 'The Forest King',
            title: 'Ancient Treant Lord',
            icon: '🌲',
            zone: 'verdantForest',
            level: 10,
            baseHp: 1000,
            baseDamage: [25, 40],
            defense: 25,
            baseExp: 500,
            baseGold: 300,
            attacks: [
                { name: 'rootSlam', damage: 100, description: 'Slams roots into the ground' },
                { name: 'natureFury', damage: 80, aoe: true, description: 'Nature magic damages all' },
                { name: 'summonTreants', description: 'Summons 2 treant adds' },
                { name: 'regenerate', heal: 5, description: 'Heals 5% HP' }
            ],
            phases: [
                { hpThreshold: 70, ability: 'enrage', description: '+25% damage' },
                { hpThreshold: 30, ability: 'lastStand', description: '+50% damage, summons 4 treants' }
            ],
            loot: {
                guaranteed: { type: 'weapon', rarity: 'rare', tier: 2 },
                bonusDrops: 2,
                bonusRarity: 'uncommon'
            }
        },

        caveHorror: {
            id: 'caveHorror',
            name: 'The Cave Horror',
            title: 'Abyssal Spider Queen',
            icon: '🕷️',
            zone: 'darkCaves',
            level: 20,
            baseHp: 3000,
            baseDamage: [50, 75],
            defense: 40,
            baseExp: 1500,
            baseGold: 900,
            attacks: [
                { name: 'venomFang', damage: 120, dot: { damage: 30, duration: 5 } },
                { name: 'webTrap', description: 'Roots player for 3s' },
                { name: 'spiderSwarm', damage: 60, aoe: true },
                { name: 'darkVenom', damage: 150, debuff: { stat: 'defense', value: -30 } }
            ],
            phases: [
                { hpThreshold: 60, ability: 'webCocoon', description: 'Heals 10% while cocooned' },
                { hpThreshold: 25, ability: 'frenzy', description: 'Attacks twice as fast' }
            ],
            loot: {
                guaranteed: { type: 'armor', rarity: 'rare', tier: 2 },
                bonusDrops: 3,
                bonusRarity: 'rare'
            }
        },

        pharaoh: {
            id: 'pharaoh',
            name: 'Pharaoh Khamun',
            title: 'The Eternal Ruler',
            icon: '👑',
            zone: 'scorchedDesert',
            level: 30,
            baseHp: 8000,
            baseDamage: [90, 130],
            defense: 60,
            baseExp: 4000,
            baseGold: 2500,
            attacks: [
                { name: 'scepterStrike', damage: 150 },
                { name: 'sandstorm', damage: 80, aoe: true, duration: 5 },
                { name: 'pharaohCurse', debuff: { stat: 'all', value: -20, duration: 10 } },
                { name: 'summonGuards', description: 'Summons 3 mummy guards' },
                { name: 'solarFlare', damage: 200, chargeTime: 3 }
            ],
            phases: [
                { hpThreshold: 75, ability: 'sandArmor', description: '+30% defense' },
                { hpThreshold: 50, ability: 'awakening', description: 'Summons 2 sphinx guards' },
                { hpThreshold: 25, ability: 'desertWrath', description: 'All attacks deal fire damage' }
            ],
            loot: {
                guaranteed: { type: 'ring', rarity: 'epic', tier: 3 },
                bonusDrops: 4,
                bonusRarity: 'rare'
            }
        },

        frostQueen: {
            id: 'frostQueen',
            name: 'Queen Elyndra',
            title: 'The Frost Sovereign',
            icon: '👸',
            zone: 'frozenPeaks',
            level: 40,
            baseHp: 20000,
            baseDamage: [150, 220],
            defense: 80,
            baseExp: 10000,
            baseGold: 6000,
            attacks: [
                { name: 'iceSpear', damage: 200, pierce: true },
                { name: 'absoluteZero', damage: 120, aoe: true, freeze: 2 },
                { name: 'blizzard', damage: 50, duration: 8, aoe: true },
                { name: 'iceClone', description: 'Creates a copy with 30% HP' },
                { name: 'shatterSoul', damage: 300, execute: true }
            ],
            phases: [
                { hpThreshold: 80, ability: 'iceShield', description: 'Absorbs 2000 damage' },
                { hpThreshold: 50, ability: 'winterStorm', description: 'Permanent blizzard' },
                { hpThreshold: 20, ability: 'frostForm', description: 'Immune to physical damage' }
            ],
            loot: {
                guaranteed: { type: 'helmet', rarity: 'legendary', tier: 4 },
                bonusDrops: 5,
                bonusRarity: 'epic'
            }
        },

        infernalLord: {
            id: 'infernalLord',
            name: 'Balrog the Destroyer',
            title: 'Lord of the Inferno',
            icon: '😈',
            zone: 'volcanicDepths',
            level: 50,
            baseHp: 50000,
            baseDamage: [250, 380],
            defense: 100,
            baseExp: 25000,
            baseGold: 15000,
            attacks: [
                { name: 'infernalSlash', damage: 350 },
                { name: 'hellfire', damage: 200, aoe: true, dot: { damage: 50, duration: 5 } },
                { name: 'demonsGrasp', damage: 400, stun: 2 },
                { name: 'summonDemons', description: 'Summons 3 demon knights' },
                { name: 'apocalypse', damage: 500, aoe: true, chargeTime: 5 }
            ],
            phases: [
                { hpThreshold: 75, ability: 'flameAura', description: 'Damages nearby players' },
                { hpThreshold: 50, ability: 'enrage', description: '+50% attack speed' },
                { hpThreshold: 25, ability: 'trueForm', description: '+100% damage, new attacks' }
            ],
            loot: {
                guaranteed: { type: 'weapon', rarity: 'legendary', tier: 5 },
                bonusDrops: 6,
                bonusRarity: 'epic'
            }
        },

        shadowEmperor: {
            id: 'shadowEmperor',
            name: 'Emperor of Shadows',
            title: 'The Void Incarnate',
            icon: '🌑',
            zone: 'shadowRealm',
            level: 60,
            baseHp: 120000,
            baseDamage: [400, 600],
            defense: 130,
            baseExp: 60000,
            baseGold: 40000,
            attacks: [
                { name: 'voidSlash', damage: 500 },
                { name: 'shadowNova', damage: 350, aoe: true },
                { name: 'realityWarp', description: 'Teleports and attacks from behind' },
                { name: 'consumeSoul', damage: 600, heal: 20 },
                { name: 'darkApocalypse', damage: 800, aoe: true, chargeTime: 6 }
            ],
            phases: [
                { hpThreshold: 80, ability: 'shadowClones', description: 'Creates 3 shadow clones' },
                { hpThreshold: 50, ability: 'voidShift', description: 'Becomes untargetable periodically' },
                { hpThreshold: 25, ability: 'finalForm', description: 'Massive power increase' }
            ],
            loot: {
                guaranteed: { type: 'armor', rarity: 'mythic', tier: 6 },
                bonusDrops: 8,
                bonusRarity: 'legendary'
            }
        },

        cosmicEntity: {
            id: 'cosmicEntity',
            name: 'The Cosmic Entity',
            title: 'End of All Things',
            icon: '🌌',
            zone: 'celestialSpire',
            level: 70,
            baseHp: 300000,
            baseDamage: [600, 900],
            defense: 160,
            baseExp: 150000,
            baseGold: 100000,
            attacks: [
                { name: 'cosmicStrike', damage: 800 },
                { name: 'starfall', damage: 500, aoe: true, hits: 5 },
                { name: 'dimensionalCollapse', damage: 1000, aoe: true },
                { name: 'createStar', description: 'Creates damaging star on field' },
                { name: 'bigBang', damage: 2000, aoe: true, chargeTime: 8 }
            ],
            phases: [
                { hpThreshold: 80, ability: 'cosmicBarrier', description: 'Shield that reflects 30% damage' },
                { hpThreshold: 60, ability: 'starSpawn', description: 'Summons celestial adds' },
                { hpThreshold: 40, ability: 'dimensionalShift', description: 'Changes arena mechanics' },
                { hpThreshold: 20, ability: 'universalCollapse', description: 'Massive continuous damage' }
            ],
            loot: {
                guaranteed: { type: 'weapon', rarity: 'divine', tier: 7 },
                bonusDrops: 10,
                bonusRarity: 'mythic'
            }
        }
    },

    // Get enemies for a zone
    getZoneEnemies: (zoneId) => {
        return EnemyData.ENEMIES[zoneId] || [];
    },

    // Get a random enemy from zone
    getRandomEnemy: (zoneId) => {
        const enemies = EnemyData.getZoneEnemies(zoneId);
        if (enemies.length === 0) return null;
        return Utils.randomElement(enemies);
    },

    // Get boss for a zone
    getZoneBoss: (zoneId) => {
        const bosses = Object.values(EnemyData.BOSSES);
        return bosses.find(b => b.zone === zoneId);
    },

    // Scale enemy to player level
    scaleEnemy: (enemy, playerLevel) => {
        const levelDiff = Math.max(0, playerLevel - 1);
        const scaleFactor = 1 + (levelDiff * 0.1);

        return {
            ...enemy,
            hp: Math.floor(enemy.baseHp * scaleFactor),
            maxHp: Math.floor(enemy.baseHp * scaleFactor),
            damage: [
                Math.floor(enemy.baseDamage[0] * scaleFactor),
                Math.floor(enemy.baseDamage[1] * scaleFactor)
            ],
            defense: Math.floor(enemy.defense * scaleFactor),
            exp: Math.floor(enemy.baseExp * scaleFactor),
            gold: Math.floor(enemy.baseGold * scaleFactor),
            level: playerLevel
        };
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { EnemyData };
}
