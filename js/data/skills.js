// ========================================
// ETERNAL GRIND - Skills Data
// ========================================

const SkillData = {
    // Skill types
    SKILL_TYPES: {
        active: 'Active',
        passive: 'Passive',
        ultimate: 'Ultimate'
    },

    // Damage types
    DAMAGE_TYPES: {
        physical: { color: '#ff6b6b', icon: '⚔️' },
        fire: { color: '#ff4500', icon: '🔥' },
        ice: { color: '#00bfff', icon: '❄️' },
        lightning: { color: '#ffd700', icon: '⚡' },
        dark: { color: '#8b008b', icon: '💀' },
        holy: { color: '#fffacd', icon: '✨' },
        poison: { color: '#32cd32', icon: '☠️' },
        arcane: { color: '#9400d3', icon: '🔮' }
    },

    // Class skills
    SKILLS: {
        // ========== WARRIOR SKILLS ==========
        warrior: {
            active: [
                {
                    id: 'slash',
                    name: 'Mighty Slash',
                    icon: '⚔️',
                    description: 'A powerful sword strike that deals {damage}% weapon damage.',
                    type: 'active',
                    damageType: 'physical',
                    manaCost: 10,
                    cooldown: 2,
                    damage: 150,
                    unlockLevel: 1
                },
                {
                    id: 'whirlwind',
                    name: 'Whirlwind',
                    icon: '🌀',
                    description: 'Spin rapidly, dealing {damage}% weapon damage to all enemies.',
                    type: 'active',
                    damageType: 'physical',
                    manaCost: 25,
                    cooldown: 6,
                    damage: 120,
                    aoe: true,
                    unlockLevel: 5
                },
                {
                    id: 'charge',
                    name: 'Charge',
                    icon: '💨',
                    description: 'Rush forward, dealing {damage}% damage and stunning for 1s.',
                    type: 'active',
                    damageType: 'physical',
                    manaCost: 20,
                    cooldown: 8,
                    damage: 100,
                    stun: 1,
                    unlockLevel: 10
                },
                {
                    id: 'shieldBash',
                    name: 'Shield Bash',
                    icon: '🛡️',
                    description: 'Bash enemy with shield, dealing {damage}% damage and reducing their damage by 20%.',
                    type: 'active',
                    damageType: 'physical',
                    manaCost: 15,
                    cooldown: 5,
                    damage: 80,
                    debuff: { stat: 'damage', value: -20, duration: 5 },
                    unlockLevel: 15
                },
                {
                    id: 'execute',
                    name: 'Execute',
                    icon: '💀',
                    description: 'Attempt to execute enemy below 30% HP, dealing {damage}% damage.',
                    type: 'active',
                    damageType: 'physical',
                    manaCost: 30,
                    cooldown: 10,
                    damage: 300,
                    executeThreshold: 30,
                    unlockLevel: 25
                }
            ],
            passive: [
                {
                    id: 'toughness',
                    name: 'Toughness',
                    icon: '💪',
                    description: 'Increase max HP by {value}%.',
                    type: 'passive',
                    maxLevel: 10,
                    valuePerLevel: 5,
                    stat: 'maxHp',
                    unlockLevel: 1
                },
                {
                    id: 'brutality',
                    name: 'Brutality',
                    icon: '🗡️',
                    description: 'Increase physical damage by {value}%.',
                    type: 'passive',
                    maxLevel: 10,
                    valuePerLevel: 3,
                    stat: 'physicalDamage',
                    unlockLevel: 5
                },
                {
                    id: 'ironSkin',
                    name: 'Iron Skin',
                    icon: '🛡️',
                    description: 'Reduce damage taken by {value}%.',
                    type: 'passive',
                    maxLevel: 5,
                    valuePerLevel: 2,
                    stat: 'damageReduction',
                    unlockLevel: 15
                }
            ],
            ultimate: {
                id: 'berserkerRage',
                name: 'Berserker Rage',
                icon: '😤',
                description: 'Enter a rage, gaining +50% damage and attack speed for 10 seconds.',
                type: 'ultimate',
                manaCost: 100,
                cooldown: 60,
                buff: { damage: 50, attackSpeed: 50, duration: 10 },
                unlockLevel: 30
            }
        },

        // ========== MAGE SKILLS ==========
        mage: {
            active: [
                {
                    id: 'fireball',
                    name: 'Fireball',
                    icon: '🔥',
                    description: 'Hurl a fireball dealing {damage}% magic damage and burning for 3s.',
                    type: 'active',
                    damageType: 'fire',
                    manaCost: 15,
                    cooldown: 3,
                    damage: 180,
                    dot: { damage: 20, duration: 3 },
                    unlockLevel: 1
                },
                {
                    id: 'frostNova',
                    name: 'Frost Nova',
                    icon: '❄️',
                    description: 'Freeze all nearby enemies, dealing {damage}% ice damage.',
                    type: 'active',
                    damageType: 'ice',
                    manaCost: 30,
                    cooldown: 8,
                    damage: 140,
                    aoe: true,
                    freeze: 2,
                    unlockLevel: 5
                },
                {
                    id: 'lightningBolt',
                    name: 'Lightning Bolt',
                    icon: '⚡',
                    description: 'Strike with lightning for {damage}% damage, chains to 2 enemies.',
                    type: 'active',
                    damageType: 'lightning',
                    manaCost: 20,
                    cooldown: 4,
                    damage: 160,
                    chain: 2,
                    unlockLevel: 10
                },
                {
                    id: 'arcaneBlast',
                    name: 'Arcane Blast',
                    icon: '🔮',
                    description: 'Pure arcane energy dealing {damage}% damage, ignores 30% resistance.',
                    type: 'active',
                    damageType: 'arcane',
                    manaCost: 35,
                    cooldown: 6,
                    damage: 220,
                    penetration: 30,
                    unlockLevel: 20
                },
                {
                    id: 'meteor',
                    name: 'Meteor',
                    icon: '☄️',
                    description: 'Call down a meteor dealing {damage}% fire damage in a large area.',
                    type: 'active',
                    damageType: 'fire',
                    manaCost: 50,
                    cooldown: 12,
                    damage: 350,
                    aoe: true,
                    unlockLevel: 25
                }
            ],
            passive: [
                {
                    id: 'arcaneIntellect',
                    name: 'Arcane Intellect',
                    icon: '📚',
                    description: 'Increase magic damage by {value}%.',
                    type: 'passive',
                    maxLevel: 10,
                    valuePerLevel: 4,
                    stat: 'magicDamage',
                    unlockLevel: 1
                },
                {
                    id: 'manaPool',
                    name: 'Mana Pool',
                    icon: '💧',
                    description: 'Increase max mana by {value}%.',
                    type: 'passive',
                    maxLevel: 10,
                    valuePerLevel: 5,
                    stat: 'maxMana',
                    unlockLevel: 5
                },
                {
                    id: 'spellMastery',
                    name: 'Spell Mastery',
                    icon: '✨',
                    description: 'Reduce spell cooldowns by {value}%.',
                    type: 'passive',
                    maxLevel: 5,
                    valuePerLevel: 4,
                    stat: 'cooldownReduction',
                    unlockLevel: 15
                }
            ],
            ultimate: {
                id: 'timeStop',
                name: 'Time Stop',
                icon: '⏱️',
                description: 'Stop time for 5 seconds, all enemies frozen while you can act freely.',
                type: 'ultimate',
                manaCost: 150,
                cooldown: 90,
                freeze: 5,
                aoe: true,
                unlockLevel: 30
            }
        },

        // ========== ROGUE SKILLS ==========
        rogue: {
            active: [
                {
                    id: 'backstab',
                    name: 'Backstab',
                    icon: '🗡️',
                    description: 'Strike from behind for {damage}% damage, always crits.',
                    type: 'active',
                    damageType: 'physical',
                    manaCost: 15,
                    cooldown: 4,
                    damage: 200,
                    guaranteedCrit: true,
                    unlockLevel: 1
                },
                {
                    id: 'fanOfKnives',
                    name: 'Fan of Knives',
                    icon: '🔪',
                    description: 'Throw knives at all enemies for {damage}% damage.',
                    type: 'active',
                    damageType: 'physical',
                    manaCost: 25,
                    cooldown: 6,
                    damage: 100,
                    aoe: true,
                    unlockLevel: 5
                },
                {
                    id: 'shadowStep',
                    name: 'Shadow Step',
                    icon: '👤',
                    description: 'Teleport behind enemy, next attack deals {damage}% bonus damage.',
                    type: 'active',
                    damageType: 'physical',
                    manaCost: 20,
                    cooldown: 8,
                    damage: 0,
                    nextAttackBonus: 100,
                    unlockLevel: 10
                },
                {
                    id: 'poisonBlade',
                    name: 'Poison Blade',
                    icon: '☠️',
                    description: 'Coat weapon in poison, attacks deal {damage}% bonus poison damage for 10s.',
                    type: 'active',
                    damageType: 'poison',
                    manaCost: 30,
                    cooldown: 15,
                    buff: { poisonDamage: 50, duration: 10 },
                    unlockLevel: 15
                },
                {
                    id: 'deathMark',
                    name: 'Death Mark',
                    icon: '💀',
                    description: 'Mark enemy for death, after 5s they take {damage}% damage.',
                    type: 'active',
                    damageType: 'physical',
                    manaCost: 40,
                    cooldown: 20,
                    damage: 500,
                    delay: 5,
                    unlockLevel: 25
                }
            ],
            passive: [
                {
                    id: 'criticalStrikes',
                    name: 'Critical Strikes',
                    icon: '⚡',
                    description: 'Increase critical hit chance by {value}%.',
                    type: 'passive',
                    maxLevel: 10,
                    valuePerLevel: 2,
                    stat: 'critChance',
                    unlockLevel: 1
                },
                {
                    id: 'lethality',
                    name: 'Lethality',
                    icon: '💀',
                    description: 'Increase critical hit damage by {value}%.',
                    type: 'passive',
                    maxLevel: 10,
                    valuePerLevel: 8,
                    stat: 'critDamage',
                    unlockLevel: 5
                },
                {
                    id: 'evasion',
                    name: 'Evasion',
                    icon: '💨',
                    description: 'Increase dodge chance by {value}%.',
                    type: 'passive',
                    maxLevel: 5,
                    valuePerLevel: 3,
                    stat: 'evasion',
                    unlockLevel: 15
                }
            ],
            ultimate: {
                id: 'shadowDance',
                name: 'Shadow Dance',
                icon: '🌑',
                description: 'Become one with shadows for 8s. +100% crit chance, +50% evasion.',
                type: 'ultimate',
                manaCost: 100,
                cooldown: 60,
                buff: { critChance: 100, evasion: 50, duration: 8 },
                unlockLevel: 30
            }
        },

        // ========== RANGER SKILLS ==========
        ranger: {
            active: [
                {
                    id: 'powerShot',
                    name: 'Power Shot',
                    icon: '🏹',
                    description: 'A powerful arrow dealing {damage}% weapon damage.',
                    type: 'active',
                    damageType: 'physical',
                    manaCost: 12,
                    cooldown: 3,
                    damage: 170,
                    unlockLevel: 1
                },
                {
                    id: 'multiShot',
                    name: 'Multi-Shot',
                    icon: '🎯',
                    description: 'Fire 5 arrows at random enemies for {damage}% damage each.',
                    type: 'active',
                    damageType: 'physical',
                    manaCost: 25,
                    cooldown: 6,
                    damage: 80,
                    hits: 5,
                    unlockLevel: 5
                },
                {
                    id: 'explosiveArrow',
                    name: 'Explosive Arrow',
                    icon: '💥',
                    description: 'Fire an explosive arrow dealing {damage}% fire damage in an area.',
                    type: 'active',
                    damageType: 'fire',
                    manaCost: 30,
                    cooldown: 8,
                    damage: 200,
                    aoe: true,
                    unlockLevel: 10
                },
                {
                    id: 'trapArrow',
                    name: 'Trap Arrow',
                    icon: '🪤',
                    description: 'Set a trap that triggers for {damage}% damage and roots for 3s.',
                    type: 'active',
                    damageType: 'physical',
                    manaCost: 20,
                    cooldown: 12,
                    damage: 150,
                    root: 3,
                    unlockLevel: 15
                },
                {
                    id: 'piercingShot',
                    name: 'Piercing Shot',
                    icon: '➡️',
                    description: 'Fire a piercing arrow that hits all enemies in a line for {damage}%.',
                    type: 'active',
                    damageType: 'physical',
                    manaCost: 35,
                    cooldown: 10,
                    damage: 180,
                    pierce: true,
                    unlockLevel: 25
                }
            ],
            passive: [
                {
                    id: 'eagleEye',
                    name: 'Eagle Eye',
                    icon: '👁️',
                    description: 'Increase accuracy and critical chance by {value}%.',
                    type: 'passive',
                    maxLevel: 10,
                    valuePerLevel: 2,
                    stat: 'critChance',
                    unlockLevel: 1
                },
                {
                    id: 'quickDraw',
                    name: 'Quick Draw',
                    icon: '⚡',
                    description: 'Increase attack speed by {value}%.',
                    type: 'passive',
                    maxLevel: 10,
                    valuePerLevel: 3,
                    stat: 'attackSpeed',
                    unlockLevel: 5
                },
                {
                    id: 'survival',
                    name: 'Survival',
                    icon: '🌿',
                    description: 'Regenerate {value}% HP per second.',
                    type: 'passive',
                    maxLevel: 5,
                    valuePerLevel: 0.5,
                    stat: 'hpRegen',
                    unlockLevel: 15
                }
            ],
            ultimate: {
                id: 'arrowStorm',
                name: 'Arrow Storm',
                icon: '🌧️',
                description: 'Rain arrows from the sky, dealing {damage}% damage 10 times over 5s.',
                type: 'ultimate',
                damageType: 'physical',
                manaCost: 120,
                cooldown: 75,
                damage: 100,
                hits: 10,
                duration: 5,
                aoe: true,
                unlockLevel: 30
            }
        },

        // ========== PALADIN SKILLS ==========
        paladin: {
            active: [
                {
                    id: 'holyStrike',
                    name: 'Holy Strike',
                    icon: '✨',
                    description: 'Smite enemy with holy light for {damage}% damage.',
                    type: 'active',
                    damageType: 'holy',
                    manaCost: 15,
                    cooldown: 3,
                    damage: 160,
                    unlockLevel: 1
                },
                {
                    id: 'divineShield',
                    name: 'Divine Shield',
                    icon: '🛡️',
                    description: 'Become invulnerable for 3 seconds.',
                    type: 'active',
                    damageType: 'holy',
                    manaCost: 50,
                    cooldown: 30,
                    invulnerable: 3,
                    unlockLevel: 5
                },
                {
                    id: 'holyLight',
                    name: 'Holy Light',
                    icon: '💚',
                    description: 'Heal yourself for {value}% of max HP.',
                    type: 'active',
                    damageType: 'holy',
                    manaCost: 25,
                    cooldown: 8,
                    heal: 30,
                    unlockLevel: 10
                },
                {
                    id: 'consecration',
                    name: 'Consecration',
                    icon: '☀️',
                    description: 'Consecrate the ground, dealing {damage}% holy damage per second for 5s.',
                    type: 'active',
                    damageType: 'holy',
                    manaCost: 35,
                    cooldown: 12,
                    damage: 60,
                    duration: 5,
                    aoe: true,
                    unlockLevel: 15
                },
                {
                    id: 'judgment',
                    name: 'Judgment',
                    icon: '⚖️',
                    description: 'Pass judgment dealing {damage}% holy damage and reducing enemy defense by 30%.',
                    type: 'active',
                    damageType: 'holy',
                    manaCost: 40,
                    cooldown: 15,
                    damage: 250,
                    debuff: { stat: 'defense', value: -30, duration: 8 },
                    unlockLevel: 25
                }
            ],
            passive: [
                {
                    id: 'divineStrength',
                    name: 'Divine Strength',
                    icon: '💪',
                    description: 'Increase all damage by {value}%.',
                    type: 'passive',
                    maxLevel: 10,
                    valuePerLevel: 3,
                    stat: 'damage',
                    unlockLevel: 1
                },
                {
                    id: 'holyArmor',
                    name: 'Holy Armor',
                    icon: '🛡️',
                    description: 'Increase defense by {value}%.',
                    type: 'passive',
                    maxLevel: 10,
                    valuePerLevel: 4,
                    stat: 'defense',
                    unlockLevel: 5
                },
                {
                    id: 'blessingOfLight',
                    name: 'Blessing of Light',
                    icon: '✨',
                    description: 'Heal {value}% HP when killing an enemy.',
                    type: 'passive',
                    maxLevel: 5,
                    valuePerLevel: 2,
                    stat: 'healOnKill',
                    unlockLevel: 15
                }
            ],
            ultimate: {
                id: 'avatarOfLight',
                name: 'Avatar of Light',
                icon: '👼',
                description: 'Transform into an avatar of light. +100% holy damage, heal 5% HP/s for 12s.',
                type: 'ultimate',
                manaCost: 150,
                cooldown: 90,
                buff: { holyDamage: 100, hpRegen: 5, duration: 12 },
                unlockLevel: 30
            }
        },

        // ========== NECROMANCER SKILLS ==========
        necromancer: {
            active: [
                {
                    id: 'darkBolt',
                    name: 'Dark Bolt',
                    icon: '💀',
                    description: 'Fire a bolt of dark energy for {damage}% damage.',
                    type: 'active',
                    damageType: 'dark',
                    manaCost: 12,
                    cooldown: 2,
                    damage: 150,
                    unlockLevel: 1
                },
                {
                    id: 'drainLife',
                    name: 'Drain Life',
                    icon: '🩸',
                    description: 'Drain enemy life for {damage}% damage, healing you for 50% of damage dealt.',
                    type: 'active',
                    damageType: 'dark',
                    manaCost: 20,
                    cooldown: 6,
                    damage: 120,
                    lifeSteal: 50,
                    unlockLevel: 5
                },
                {
                    id: 'summonSkeleton',
                    name: 'Summon Skeleton',
                    icon: '💀',
                    description: 'Summon a skeleton warrior to fight for you for 30 seconds.',
                    type: 'active',
                    damageType: 'dark',
                    manaCost: 40,
                    cooldown: 15,
                    summon: { type: 'skeleton', duration: 30, damage: 50 },
                    unlockLevel: 10
                },
                {
                    id: 'curseOfWeakness',
                    name: 'Curse of Weakness',
                    icon: '🌑',
                    description: 'Curse enemy, reducing their damage and defense by 25% for 10s.',
                    type: 'active',
                    damageType: 'dark',
                    manaCost: 25,
                    cooldown: 12,
                    debuff: { stat: 'all', value: -25, duration: 10 },
                    unlockLevel: 15
                },
                {
                    id: 'deathCoil',
                    name: 'Death Coil',
                    icon: '☠️',
                    description: 'Launch a coil of death energy for {damage}% damage. Heals if enemy dies.',
                    type: 'active',
                    damageType: 'dark',
                    manaCost: 45,
                    cooldown: 10,
                    damage: 280,
                    healOnKill: 30,
                    unlockLevel: 25
                }
            ],
            passive: [
                {
                    id: 'darkArts',
                    name: 'Dark Arts',
                    icon: '📖',
                    description: 'Increase dark damage by {value}%.',
                    type: 'passive',
                    maxLevel: 10,
                    valuePerLevel: 4,
                    stat: 'darkDamage',
                    unlockLevel: 1
                },
                {
                    id: 'soulHarvest',
                    name: 'Soul Harvest',
                    icon: '👻',
                    description: 'Gain {value}% mana when killing an enemy.',
                    type: 'passive',
                    maxLevel: 10,
                    valuePerLevel: 2,
                    stat: 'manaOnKill',
                    unlockLevel: 5
                },
                {
                    id: 'unholyPact',
                    name: 'Unholy Pact',
                    icon: '🩸',
                    description: 'Increase life steal by {value}%.',
                    type: 'passive',
                    maxLevel: 5,
                    valuePerLevel: 3,
                    stat: 'lifeSteal',
                    unlockLevel: 15
                }
            ],
            ultimate: {
                id: 'armyOfTheDead',
                name: 'Army of the Dead',
                icon: '💀',
                description: 'Raise an army of 5 skeletons and 2 skeleton mages for 20 seconds.',
                type: 'ultimate',
                manaCost: 200,
                cooldown: 120,
                summon: { skeletons: 5, mages: 2, duration: 20 },
                unlockLevel: 30
            }
        }
    },

    // Universal skills available to all classes
    UNIVERSAL_SKILLS: [
        {
            id: 'basicAttack',
            name: 'Basic Attack',
            icon: '👊',
            description: 'A basic attack dealing 100% weapon damage.',
            type: 'active',
            damageType: 'physical',
            manaCost: 0,
            cooldown: 0,
            damage: 100,
            unlockLevel: 1
        }
    ],

    // Get skills for a class
    getClassSkills: (className) => {
        const classSkills = SkillData.SKILLS[className];
        if (!classSkills) return { active: [], passive: [], ultimate: null };
        return classSkills;
    },

    // Get skill by ID
    getSkillById: (className, skillId) => {
        const classSkills = SkillData.getClassSkills(className);

        // Check active skills
        const activeSkill = classSkills.active?.find(s => s.id === skillId);
        if (activeSkill) return activeSkill;

        // Check passive skills
        const passiveSkill = classSkills.passive?.find(s => s.id === skillId);
        if (passiveSkill) return passiveSkill;

        // Check ultimate
        if (classSkills.ultimate?.id === skillId) return classSkills.ultimate;

        // Check universal skills
        return SkillData.UNIVERSAL_SKILLS.find(s => s.id === skillId);
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SkillData };
}
