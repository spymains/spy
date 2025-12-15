// ========================================
// ETERNAL GRIND - Zone Data
// ========================================

const ZoneData = {
    // All game zones
    ZONES: {
        verdantForest: {
            id: 'verdantForest',
            name: 'Verdant Forest',
            icon: '🌲',
            description: 'A lush forest teeming with wildlife and hidden dangers.',
            levelRange: [1, 10],
            unlockLevel: 1,
            background: {
                gradient: ['#1a2f1a', '#0d1f0d', '#051005'],
                particles: ['🍃', '🌿']
            },
            music: 'forest_ambience',
            enemySpawnRate: 2000, // ms between spawns
            eliteChance: 5, // %
            championChance: 1, // %
            bossId: 'forestKing'
        },

        darkCaves: {
            id: 'darkCaves',
            name: 'Dark Caves',
            icon: '🕳️',
            description: 'A network of underground caverns filled with creatures that shun the light.',
            levelRange: [10, 20],
            unlockLevel: 10,
            background: {
                gradient: ['#1a1a2e', '#0f0f1f', '#050510'],
                particles: ['💎', '🦇']
            },
            music: 'cave_ambience',
            enemySpawnRate: 2200,
            eliteChance: 7,
            championChance: 2,
            bossId: 'caveHorror'
        },

        scorchedDesert: {
            id: 'scorchedDesert',
            name: 'Scorched Desert',
            icon: '🏜️',
            description: 'An endless expanse of burning sands and ancient ruins.',
            levelRange: [20, 30],
            unlockLevel: 20,
            background: {
                gradient: ['#3d2914', '#2a1c0a', '#1a1005'],
                particles: ['🌵', '☀️']
            },
            music: 'desert_ambience',
            enemySpawnRate: 2500,
            eliteChance: 8,
            championChance: 3,
            bossId: 'pharaoh'
        },

        frozenPeaks: {
            id: 'frozenPeaks',
            name: 'Frozen Peaks',
            icon: '🏔️',
            description: 'Treacherous mountain peaks where eternal winter reigns.',
            levelRange: [30, 40],
            unlockLevel: 30,
            background: {
                gradient: ['#1a2a3a', '#0f1a2a', '#05101a'],
                particles: ['❄️', '🌨️']
            },
            music: 'frozen_ambience',
            enemySpawnRate: 2800,
            eliteChance: 10,
            championChance: 4,
            bossId: 'frostQueen'
        },

        volcanicDepths: {
            id: 'volcanicDepths',
            name: 'Volcanic Depths',
            icon: '🌋',
            description: 'The fiery depths of an active volcano, home to demonic forces.',
            levelRange: [40, 50],
            unlockLevel: 40,
            background: {
                gradient: ['#3d1414', '#2a0a0a', '#1a0505'],
                particles: ['🔥', '💨']
            },
            music: 'volcanic_ambience',
            enemySpawnRate: 3000,
            eliteChance: 12,
            championChance: 5,
            bossId: 'infernalLord'
        },

        shadowRealm: {
            id: 'shadowRealm',
            name: 'Shadow Realm',
            icon: '🌑',
            description: 'A dimension of darkness where shadows come alive.',
            levelRange: [50, 60],
            unlockLevel: 50,
            background: {
                gradient: ['#1a0a2a', '#0f051a', '#05000f'],
                particles: ['👁️', '🌀']
            },
            music: 'shadow_ambience',
            enemySpawnRate: 3200,
            eliteChance: 15,
            championChance: 6,
            bossId: 'shadowEmperor'
        },

        celestialSpire: {
            id: 'celestialSpire',
            name: 'Celestial Spire',
            icon: '✨',
            description: 'A tower reaching into the heavens, guarded by cosmic entities.',
            levelRange: [60, 100],
            unlockLevel: 60,
            background: {
                gradient: ['#1a1a3a', '#0a0a2a', '#05051a'],
                particles: ['⭐', '🌟']
            },
            music: 'celestial_ambience',
            enemySpawnRate: 3500,
            eliteChance: 18,
            championChance: 8,
            bossId: 'cosmicEntity'
        }
    },

    // Special zones (events, dungeons)
    SPECIAL_ZONES: {
        infiniteTower: {
            id: 'infiniteTower',
            name: 'Infinite Tower',
            icon: '🗼',
            description: 'An endless tower with progressively harder floors. How high can you climb?',
            type: 'infinite',
            unlockLevel: 20,
            floorScaling: {
                hpMultiplier: 1.1,
                damageMultiplier: 1.08,
                rewardMultiplier: 1.15
            },
            milestones: {
                10: { reward: 'rare_chest', title: 'Tower Novice' },
                25: { reward: 'epic_chest', title: 'Tower Climber' },
                50: { reward: 'legendary_chest', title: 'Tower Master' },
                100: { reward: 'mythic_chest', title: 'Tower Legend' }
            }
        },

        bossRush: {
            id: 'bossRush',
            name: 'Boss Rush',
            icon: '👹',
            description: 'Face all bosses in succession. Defeat them all for ultimate rewards!',
            type: 'gauntlet',
            unlockLevel: 40,
            bosses: ['forestKing', 'caveHorror', 'pharaoh', 'frostQueen', 'infernalLord', 'shadowEmperor', 'cosmicEntity'],
            rewards: {
                completion: { gold: 50000, gems: 100, guaranteedMythic: true },
                perBoss: { gold: 5000, exp: 10000 }
            }
        },

        chaosRift: {
            id: 'chaosRift',
            name: 'Chaos Rift',
            icon: '🌀',
            description: 'A chaotic dimension where enemies from all zones appear randomly.',
            type: 'random',
            unlockLevel: 30,
            bonuses: {
                expMultiplier: 1.5,
                goldMultiplier: 1.5,
                dropRateBonus: 25
            }
        },

        ancientVault: {
            id: 'ancientVault',
            name: 'Ancient Vault',
            icon: '🏛️',
            description: 'A treasure vault filled with powerful guardians and rare loot.',
            type: 'dungeon',
            unlockLevel: 25,
            stages: 5,
            guaranteedLoot: ['epic', 'epic', 'legendary'],
            cooldown: 86400000 // 24 hours
        }
    },

    // Zone effects and modifiers
    ZONE_MODIFIERS: {
        // Random modifiers that can appear in zones
        burning: {
            name: 'Burning Ground',
            icon: '🔥',
            description: 'Take fire damage over time while fighting.',
            effect: { dot: { damage: 1, interval: 1000 } }
        },
        frozen: {
            name: 'Frozen Air',
            icon: '❄️',
            description: 'Attack speed reduced by 20%.',
            effect: { attackSpeed: -20 }
        },
        cursed: {
            name: 'Cursed Land',
            icon: '💀',
            description: 'Healing reduced by 50%.',
            effect: { healingReduction: 50 }
        },
        empowered: {
            name: 'Empowered Enemies',
            icon: '💪',
            description: 'Enemies deal 25% more damage but give 50% more exp.',
            effect: { enemyDamage: 25, expBonus: 50 }
        },
        treasure: {
            name: 'Treasure Trove',
            icon: '💰',
            description: 'Gold drops increased by 100%.',
            effect: { goldBonus: 100 }
        },
        bloodmoon: {
            name: 'Blood Moon',
            icon: '🌙',
            description: 'Elite spawn rate doubled. Better loot drops.',
            effect: { eliteRate: 100, dropBonus: 25 }
        }
    },

    // Get zone by ID
    getZone: (zoneId) => {
        return ZoneData.ZONES[zoneId] || null;
    },

    // Get all unlocked zones for a player level
    getUnlockedZones: (playerLevel) => {
        return Object.values(ZoneData.ZONES).filter(zone => playerLevel >= zone.unlockLevel);
    },

    // Get recommended zone for player level
    getRecommendedZone: (playerLevel) => {
        const zones = Object.values(ZoneData.ZONES);
        for (let i = zones.length - 1; i >= 0; i--) {
            if (playerLevel >= zones[i].levelRange[0]) {
                return zones[i];
            }
        }
        return zones[0];
    },

    // Check if zone is unlocked
    isZoneUnlocked: (zoneId, playerLevel) => {
        const zone = ZoneData.getZone(zoneId);
        return zone && playerLevel >= zone.unlockLevel;
    },

    // Get zone difficulty for player
    getZoneDifficulty: (zoneId, playerLevel) => {
        const zone = ZoneData.getZone(zoneId);
        if (!zone) return 'unknown';

        const avgZoneLevel = (zone.levelRange[0] + zone.levelRange[1]) / 2;
        const diff = playerLevel - avgZoneLevel;

        if (diff < -10) return 'deadly';
        if (diff < -5) return 'hard';
        if (diff < 5) return 'normal';
        if (diff < 10) return 'easy';
        return 'trivial';
    },

    // Calculate enemy level for zone
    getEnemyLevel: (zone, playerLevel) => {
        const minLevel = zone.levelRange[0];
        const maxLevel = zone.levelRange[1];

        // Enemy level scales with player but stays within zone range
        const targetLevel = Utils.clamp(playerLevel, minLevel, maxLevel);

        // Add some variance
        const variance = Utils.random(-2, 2);
        return Utils.clamp(targetLevel + variance, minLevel, maxLevel);
    },

    // Get random zone modifier
    getRandomModifier: () => {
        const modifiers = Object.keys(ZoneData.ZONE_MODIFIERS);
        if (Math.random() < 0.3) { // 30% chance for a modifier
            return ZoneData.ZONE_MODIFIERS[Utils.randomElement(modifiers)];
        }
        return null;
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ZoneData };
}
