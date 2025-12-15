// ========================================
// ETERNAL GRIND - Quest Data
// ========================================

const QuestData = {
    // Quest types
    QUEST_TYPES: {
        kill: { icon: '⚔️', verb: 'Kill' },
        collect: { icon: '📦', verb: 'Collect' },
        boss: { icon: '👹', verb: 'Defeat' },
        explore: { icon: '🗺️', verb: 'Explore' },
        craft: { icon: '🔨', verb: 'Craft' },
        upgrade: { icon: '⬆️', verb: 'Upgrade' }
    },

    // Quest templates for procedural generation
    QUEST_TEMPLATES: {
        // Kill quests
        kill: [
            { titleTemplate: 'Hunt the {enemy}', descTemplate: 'Eliminate {count} {enemy} in {zone}.' },
            { titleTemplate: '{enemy} Extermination', descTemplate: 'The {zone} is infested with {enemy}. Kill {count} of them.' },
            { titleTemplate: 'Clear the {zone}', descTemplate: 'Defeat {count} {enemy} to restore peace.' },
            { titleTemplate: 'Bounty: {enemy}', descTemplate: 'A bounty has been placed on {enemy}. Slay {count}.' },
            { titleTemplate: '{enemy} Menace', descTemplate: '{enemy} are threatening travelers. Dispatch {count}.' }
        ],

        // Boss quests
        boss: [
            { titleTemplate: 'Slay {boss}', descTemplate: 'Challenge and defeat {boss} in {zone}.' },
            { titleTemplate: 'The {boss} Challenge', descTemplate: 'Prove your worth by defeating {boss}.' },
            { titleTemplate: 'Legendary Hunt: {boss}', descTemplate: 'Track down and slay the legendary {boss}.' },
            { titleTemplate: 'Final Confrontation', descTemplate: 'Face {boss}, the terror of {zone}.' }
        ],

        // Collect quests
        collect: [
            { titleTemplate: 'Gather {item}', descTemplate: 'Collect {count} {item} from {zone}.' },
            { titleTemplate: 'Resource Expedition', descTemplate: 'Gather {count} {item} for the guild.' },
            { titleTemplate: 'Precious Materials', descTemplate: 'Find {count} rare {item} in {zone}.' }
        ],

        // Explore quests
        explore: [
            { titleTemplate: 'Scout {zone}', descTemplate: 'Explore {zone} and defeat {count} enemies.' },
            { titleTemplate: 'Uncharted Territory', descTemplate: 'Map out {zone} by clearing {count} enemies.' },
            { titleTemplate: 'Into the Unknown', descTemplate: 'Venture into {zone} and survive {count} battles.' }
        ]
    },

    // Collectible items for quests
    COLLECTIBLES: {
        verdantForest: ['Ancient Bark', 'Forest Crystal', 'Moonpetal', 'Beast Fang'],
        darkCaves: ['Cave Ore', 'Spider Silk', 'Shadow Gem', 'Bat Wing'],
        scorchedDesert: ['Sun Stone', 'Desert Rose', 'Ancient Scarab', 'Mummy Wrapping'],
        frozenPeaks: ['Frost Crystal', 'Yeti Fur', 'Ice Shard', 'Frozen Heart'],
        volcanicDepths: ['Fire Stone', 'Demon Horn', 'Volcanic Glass', 'Ember Core'],
        shadowRealm: ['Shadow Essence', 'Void Crystal', 'Soul Fragment', 'Dark Matter'],
        celestialSpire: ['Star Dust', 'Celestial Shard', 'Divine Essence', 'Cosmic Core']
    },

    // Daily quest templates
    DAILY_QUESTS: [
        {
            id: 'daily_kills',
            title: 'Daily Grind',
            description: 'Defeat 50 enemies in any zone.',
            type: 'kill',
            requirement: 50,
            rewards: { gold: 500, exp: 1000 }
        },
        {
            id: 'daily_boss',
            title: 'Boss Hunter',
            description: 'Defeat any boss.',
            type: 'boss',
            requirement: 1,
            rewards: { gold: 1000, exp: 2000, gems: 5 }
        },
        {
            id: 'daily_crits',
            title: 'Critical Master',
            description: 'Land 20 critical hits.',
            type: 'special',
            requirement: 20,
            rewards: { gold: 300, exp: 500 }
        },
        {
            id: 'daily_gold',
            title: 'Gold Rush',
            description: 'Collect 1000 gold.',
            type: 'collect',
            requirement: 1000,
            rewards: { exp: 1500, gems: 3 }
        },
        {
            id: 'daily_nodamage',
            title: 'Flawless Victory',
            description: 'Kill 10 enemies without taking damage.',
            type: 'special',
            requirement: 10,
            rewards: { gold: 800, exp: 1000, gems: 2 }
        }
    ],

    // Weekly quest templates
    WEEKLY_QUESTS: [
        {
            id: 'weekly_kills',
            title: 'Weekly Massacre',
            description: 'Defeat 500 enemies.',
            type: 'kill',
            requirement: 500,
            rewards: { gold: 5000, exp: 10000, gems: 20 }
        },
        {
            id: 'weekly_bosses',
            title: 'Boss Slayer',
            description: 'Defeat 5 different bosses.',
            type: 'boss',
            requirement: 5,
            rewards: { gold: 10000, exp: 20000, gems: 50 }
        },
        {
            id: 'weekly_legendary',
            title: 'Legendary Hunter',
            description: 'Find a Legendary or better item.',
            type: 'special',
            requirement: 1,
            rewards: { gold: 8000, exp: 15000, gems: 30 }
        }
    ],

    // Achievement quests (permanent)
    ACHIEVEMENT_QUESTS: [
        {
            id: 'ach_firstblood',
            title: 'First Blood',
            description: 'Defeat your first enemy.',
            type: 'kill',
            requirement: 1,
            rewards: { gold: 50, exp: 100 },
            oneTime: true
        },
        {
            id: 'ach_centurion',
            title: 'Centurion',
            description: 'Defeat 100 enemies.',
            type: 'kill',
            requirement: 100,
            rewards: { gold: 500, exp: 1000, title: 'Centurion' },
            oneTime: true
        },
        {
            id: 'ach_thousandslayer',
            title: 'Thousand Slayer',
            description: 'Defeat 1,000 enemies.',
            type: 'kill',
            requirement: 1000,
            rewards: { gold: 5000, exp: 10000, title: 'Slayer' },
            oneTime: true
        },
        {
            id: 'ach_bossslayer',
            title: 'Boss Slayer',
            description: 'Defeat your first boss.',
            type: 'boss',
            requirement: 1,
            rewards: { gold: 1000, exp: 2000, title: 'Boss Slayer' },
            oneTime: true
        },
        {
            id: 'ach_legendary',
            title: 'Legendary Find',
            description: 'Find your first Legendary item.',
            type: 'special',
            requirement: 1,
            rewards: { gold: 2000, exp: 5000, title: 'Treasure Hunter' },
            oneTime: true
        },
        {
            id: 'ach_maxlevel',
            title: 'Maximum Power',
            description: 'Reach level 100.',
            type: 'special',
            requirement: 100,
            rewards: { gold: 100000, gems: 500, title: 'Ascended' },
            oneTime: true
        }
    ]
};

// Quest Generator
const QuestGenerator = {
    // Generate a random quest for a zone
    generateQuest: (zoneId, playerLevel, zoneData) => {
        const questTypes = ['kill', 'kill', 'kill', 'boss', 'collect', 'explore'];
        const type = Utils.randomElement(questTypes);

        let quest;
        switch (type) {
            case 'kill':
                quest = QuestGenerator.generateKillQuest(zoneId, playerLevel, zoneData);
                break;
            case 'boss':
                quest = QuestGenerator.generateBossQuest(zoneId, playerLevel, zoneData);
                break;
            case 'collect':
                quest = QuestGenerator.generateCollectQuest(zoneId, playerLevel);
                break;
            case 'explore':
                quest = QuestGenerator.generateExploreQuest(zoneId, playerLevel, zoneData);
                break;
            default:
                quest = QuestGenerator.generateKillQuest(zoneId, playerLevel, zoneData);
        }

        return quest;
    },

    // Generate kill quest
    generateKillQuest: (zoneId, playerLevel, zoneData) => {
        const enemies = EnemyData.getZoneEnemies(zoneId);
        if (enemies.length === 0) return null;

        const enemy = Utils.randomElement(enemies);
        const template = Utils.randomElement(QuestData.QUEST_TEMPLATES.kill);
        const count = Utils.random(5, 20) + Math.floor(playerLevel / 5);

        const title = template.titleTemplate
            .replace('{enemy}', enemy.name)
            .replace('{zone}', zoneData?.name || 'Unknown');

        const description = template.descTemplate
            .replace('{enemy}', enemy.name)
            .replace('{zone}', zoneData?.name || 'Unknown')
            .replace('{count}', count);

        return {
            id: Utils.generateId(),
            type: 'kill',
            title,
            description,
            target: enemy.id,
            targetName: enemy.name,
            zone: zoneId,
            requirement: count,
            progress: 0,
            rewards: QuestGenerator.calculateRewards(playerLevel, 'kill', count),
            isComplete: false
        };
    },

    // Generate boss quest
    generateBossQuest: (zoneId, playerLevel, zoneData) => {
        const boss = EnemyData.getZoneBoss(zoneId);
        if (!boss) return QuestGenerator.generateKillQuest(zoneId, playerLevel, zoneData);

        const template = Utils.randomElement(QuestData.QUEST_TEMPLATES.boss);

        const title = template.titleTemplate
            .replace('{boss}', boss.name)
            .replace('{zone}', zoneData?.name || 'Unknown');

        const description = template.descTemplate
            .replace('{boss}', boss.name)
            .replace('{zone}', zoneData?.name || 'Unknown');

        return {
            id: Utils.generateId(),
            type: 'boss',
            title,
            description,
            target: boss.id,
            targetName: boss.name,
            zone: zoneId,
            requirement: 1,
            progress: 0,
            rewards: QuestGenerator.calculateRewards(playerLevel, 'boss', 1),
            isComplete: false
        };
    },

    // Generate collect quest
    generateCollectQuest: (zoneId, playerLevel) => {
        const collectibles = QuestData.COLLECTIBLES[zoneId];
        if (!collectibles) return null;

        const item = Utils.randomElement(collectibles);
        const template = Utils.randomElement(QuestData.QUEST_TEMPLATES.collect);
        const count = Utils.random(3, 10) + Math.floor(playerLevel / 10);

        const title = template.titleTemplate.replace('{item}', item);
        const description = template.descTemplate
            .replace('{item}', item)
            .replace('{count}', count)
            .replace('{zone}', zoneId);

        return {
            id: Utils.generateId(),
            type: 'collect',
            title,
            description,
            target: item,
            zone: zoneId,
            requirement: count,
            progress: 0,
            rewards: QuestGenerator.calculateRewards(playerLevel, 'collect', count),
            isComplete: false
        };
    },

    // Generate explore quest
    generateExploreQuest: (zoneId, playerLevel, zoneData) => {
        const template = Utils.randomElement(QuestData.QUEST_TEMPLATES.explore);
        const count = Utils.random(10, 30) + Math.floor(playerLevel / 3);

        const title = template.titleTemplate.replace('{zone}', zoneData?.name || 'Unknown');
        const description = template.descTemplate
            .replace('{zone}', zoneData?.name || 'Unknown')
            .replace('{count}', count);

        return {
            id: Utils.generateId(),
            type: 'explore',
            title,
            description,
            zone: zoneId,
            requirement: count,
            progress: 0,
            rewards: QuestGenerator.calculateRewards(playerLevel, 'explore', count),
            isComplete: false
        };
    },

    // Calculate quest rewards based on type and difficulty
    calculateRewards: (playerLevel, questType, count) => {
        const baseGold = 50 + playerLevel * 10;
        const baseExp = 100 + playerLevel * 20;

        const multipliers = {
            kill: { gold: 1, exp: 1 },
            boss: { gold: 5, exp: 5, gems: 5 },
            collect: { gold: 1.5, exp: 1.2 },
            explore: { gold: 1.2, exp: 1.5 }
        };

        const mult = multipliers[questType] || { gold: 1, exp: 1 };

        const rewards = {
            gold: Math.floor(baseGold * mult.gold * (count / 10)),
            exp: Math.floor(baseExp * mult.exp * (count / 10))
        };

        if (mult.gems) {
            rewards.gems = mult.gems;
        }

        // Chance for bonus item
        if (Math.random() < 0.2) {
            rewards.bonusItem = true;
        }

        return rewards;
    },

    // Get a daily quest
    getDailyQuest: () => {
        const quest = Utils.randomElement(QuestData.DAILY_QUESTS);
        return {
            ...quest,
            id: Utils.generateId(),
            progress: 0,
            isComplete: false,
            isDaily: true,
            expiresAt: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
        };
    },

    // Get a weekly quest
    getWeeklyQuest: () => {
        const quest = Utils.randomElement(QuestData.WEEKLY_QUESTS);
        return {
            ...quest,
            id: Utils.generateId(),
            progress: 0,
            isComplete: false,
            isWeekly: true,
            expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
        };
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QuestData, QuestGenerator };
}
