// ========================================
// ETERNAL GRIND - Player System
// ========================================

class Player {
    constructor() {
        // Identity
        this.name = 'Hero';
        this.class = 'warrior';
        this.level = 1;
        this.title = '';

        // Experience
        this.exp = 0;
        this.expToLevel = CONSTANTS.EXP_BASE;

        // Base stats
        this.baseStats = {
            strength: 10,
            vitality: 10,
            agility: 10,
            intelligence: 10
        };

        // Calculated stats
        this.stats = {};

        // Resources
        this.hp = 100;
        this.maxHp = 100;
        this.mana = 50;
        this.maxMana = 50;

        // Currency
        this.gold = 0;
        this.gems = 0;

        // Equipment
        this.equipment = {
            weapon: null,
            helmet: null,
            armor: null,
            gloves: null,
            boots: null,
            ring: null,
            amulet: null
        };

        // Inventory
        this.inventory = [];
        this.maxInventory = CONSTANTS.MAX_INVENTORY_SIZE;

        // Skills
        this.skills = {};
        this.skillPoints = 0;
        this.equippedSkills = [null, null, null, null, null, null]; // 5 regular + 1 ultimate
        this.skillCooldowns = {};

        // Potions
        this.potions = {
            health: 5,
            mana: 5
        };

        // Combat state
        this.inCombat = false;
        this.lastCombatTime = 0;

        // Buffs and debuffs
        this.buffs = [];
        this.debuffs = [];

        // Statistics
        this.statistics = {
            totalKills: 0,
            bossKills: 0,
            totalDamageDealt: 0,
            totalDamageTaken: 0,
            totalHealing: 0,
            goldEarned: 0,
            itemsFound: 0,
            criticalHits: 0,
            highestHit: 0,
            deathCount: 0,
            questsCompleted: 0,
            playTime: 0
        };

        // Current zone
        this.currentZone = 'verdantForest';

        // Achievements/titles
        this.unlockedTitles = [];
        this.completedAchievements = [];

        // Initialize
        this.recalculateStats();
    }

    // Initialize player with class
    initialize(name, playerClass) {
        this.name = name;
        this.class = playerClass;

        // Set base stats based on class
        const classStats = {
            warrior: { strength: 15, vitality: 14, agility: 10, intelligence: 6 },
            mage: { strength: 6, vitality: 10, agility: 10, intelligence: 18 },
            rogue: { strength: 10, vitality: 8, agility: 16, intelligence: 10 },
            ranger: { strength: 12, vitality: 10, agility: 14, intelligence: 10 },
            paladin: { strength: 12, vitality: 15, agility: 8, intelligence: 12 },
            necromancer: { strength: 6, vitality: 10, agility: 8, intelligence: 18 }
        };

        this.baseStats = classStats[playerClass] || classStats.warrior;

        // Set starting skills
        this.initializeClassSkills();

        // Recalculate everything
        this.recalculateStats();

        // Full heal
        this.hp = this.maxHp;
        this.mana = this.maxMana;
    }

    // Initialize class-specific skills
    initializeClassSkills() {
        const classSkills = SkillData.getClassSkills(this.class);

        // Unlock first active skill
        if (classSkills.active && classSkills.active.length > 0) {
            const firstSkill = classSkills.active[0];
            this.skills[firstSkill.id] = { level: 1, unlocked: true };
            this.equippedSkills[0] = firstSkill.id;
        }

        // Add basic attack to slot 1 (always available)
        this.skills['basicAttack'] = { level: 1, unlocked: true };
    }

    // Recalculate all stats based on equipment, buffs, etc.
    recalculateStats() {
        // Start with base stats
        const stats = { ...this.baseStats };

        // Add level bonuses
        stats.strength += (this.level - 1) * 2;
        stats.vitality += (this.level - 1) * 2;
        stats.agility += (this.level - 1) * 2;
        stats.intelligence += (this.level - 1) * 2;

        // Equipment bonuses
        let equipmentStats = this.getEquipmentStats();
        Object.keys(equipmentStats).forEach(stat => {
            stats[stat] = (stats[stat] || 0) + equipmentStats[stat];
        });

        // Passive skill bonuses
        let passiveStats = this.getPassiveSkillStats();
        Object.keys(passiveStats).forEach(stat => {
            stats[stat] = (stats[stat] || 0) + passiveStats[stat];
        });

        // Apply buff bonuses
        this.buffs.forEach(buff => {
            if (buff.stat && buff.value) {
                stats[buff.stat] = (stats[buff.stat] || 0) + buff.value;
            }
        });

        // Calculate derived stats
        this.stats = {
            ...stats,
            // HP = base + vitality * 10
            maxHp: 100 + stats.vitality * 10 + (stats.maxHp || 0),
            // Mana = base + intelligence * 5
            maxMana: 50 + stats.intelligence * 5 + (stats.maxMana || 0),
            // Attack power
            attackPower: stats.strength * 2 + (stats.attackPower || 0),
            // Magic power
            magicPower: stats.intelligence * 2 + (stats.magicPower || 0),
            // Defense
            defense: stats.vitality + (stats.defense || 0),
            // Crit chance
            critChance: CONSTANTS.BASE_CRIT_CHANCE + stats.agility * 0.5 + (stats.critChance || 0),
            // Crit damage
            critDamage: CONSTANTS.CRIT_DAMAGE_MULTIPLIER * 100 + (stats.critDamage || 0),
            // Attack speed (attacks per second base 1)
            attackSpeed: 1 + stats.agility * 0.01 + (stats.attackSpeed || 0) / 100,
            // Evasion
            evasion: stats.agility * 0.3 + (stats.evasion || 0),
            // Life steal
            lifeSteal: stats.lifeSteal || 0,
            // HP regen per second
            hpRegen: stats.vitality * 0.1 + (stats.hpRegen || 0),
            // Mana regen per second
            manaRegen: stats.intelligence * 0.2 + (stats.manaRegen || 0),
            // Damage reduction %
            damageReduction: stats.damageReduction || 0,
            // Gold find %
            goldFind: stats.goldFind || 0,
            // Cooldown reduction %
            cooldownReduction: stats.cooldownReduction || 0
        };

        // Update current HP/Mana if max changed
        if (this.hp > this.stats.maxHp) this.hp = this.stats.maxHp;
        if (this.mana > this.stats.maxMana) this.mana = this.stats.maxMana;

        this.maxHp = this.stats.maxHp;
        this.maxMana = this.stats.maxMana;
    }

    // Get total stats from equipment
    getEquipmentStats() {
        const totalStats = {};

        Object.values(this.equipment).forEach(item => {
            if (item && item.stats) {
                Object.keys(item.stats).forEach(stat => {
                    totalStats[stat] = (totalStats[stat] || 0) + item.stats[stat];
                });
            }
        });

        return totalStats;
    }

    // Get total stats from passive skills
    getPassiveSkillStats() {
        const totalStats = {};
        const classSkills = SkillData.getClassSkills(this.class);

        if (classSkills.passive) {
            classSkills.passive.forEach(skill => {
                const playerSkill = this.skills[skill.id];
                if (playerSkill && playerSkill.unlocked && skill.stat) {
                    const value = skill.valuePerLevel * playerSkill.level;
                    totalStats[skill.stat] = (totalStats[skill.stat] || 0) + value;
                }
            });
        }

        return totalStats;
    }

    // Gain experience
    gainExp(amount) {
        this.exp += amount;

        // Check for level up
        while (this.exp >= this.expToLevel) {
            this.levelUp();
        }
    }

    // Level up
    levelUp() {
        this.exp -= this.expToLevel;
        this.level++;

        // Increase exp required
        this.expToLevel = Math.floor(CONSTANTS.EXP_BASE * Math.pow(CONSTANTS.EXP_MULTIPLIER, this.level - 1));

        // Grant skill point
        this.skillPoints++;

        // Recalculate stats
        this.recalculateStats();

        // Full heal on level up
        this.hp = this.maxHp;
        this.mana = this.maxMana;

        // Check for new skill unlocks
        this.checkSkillUnlocks();

        // Trigger level up event
        if (typeof Game !== 'undefined' && Game.events) {
            Game.events.emit('playerLevelUp', { level: this.level });
        }

        return true;
    }

    // Check and unlock new skills based on level
    checkSkillUnlocks() {
        const classSkills = SkillData.getClassSkills(this.class);
        const allSkills = [
            ...(classSkills.active || []),
            ...(classSkills.passive || []),
            classSkills.ultimate
        ].filter(Boolean);

        allSkills.forEach(skill => {
            if (skill.unlockLevel <= this.level && !this.skills[skill.id]) {
                this.skills[skill.id] = { level: 0, unlocked: true };

                if (typeof Game !== 'undefined' && Game.events) {
                    Game.events.emit('skillUnlocked', { skill });
                }
            }
        });
    }

    // Use a skill
    useSkill(skillId) {
        const skill = SkillData.getSkillById(this.class, skillId);
        if (!skill) return { success: false, reason: 'Skill not found' };

        // Check if on cooldown
        if (this.skillCooldowns[skillId] && this.skillCooldowns[skillId] > Date.now()) {
            return { success: false, reason: 'On cooldown' };
        }

        // Check mana
        if (skill.manaCost > this.mana) {
            return { success: false, reason: 'Not enough mana' };
        }

        // Use mana
        this.mana -= skill.manaCost;

        // Apply cooldown (with reduction)
        const cooldownTime = skill.cooldown * 1000 * (1 - this.stats.cooldownReduction / 100);
        this.skillCooldowns[skillId] = Date.now() + cooldownTime;

        return { success: true, skill };
    }

    // Learn/upgrade a skill
    learnSkill(skillId) {
        if (this.skillPoints <= 0) return false;

        const skill = SkillData.getSkillById(this.class, skillId);
        if (!skill) return false;

        // Check if skill exists and is unlocked
        if (!this.skills[skillId] || !this.skills[skillId].unlocked) return false;

        // Check max level for passive skills
        if (skill.type === 'passive' && this.skills[skillId].level >= skill.maxLevel) {
            return false;
        }

        // Active skills max at level 1 (for now)
        if (skill.type === 'active' && this.skills[skillId].level >= 1) {
            return false;
        }

        this.skills[skillId].level++;
        this.skillPoints--;
        this.recalculateStats();

        return true;
    }

    // Take damage
    takeDamage(amount, source = 'enemy') {
        // Apply damage reduction
        const reduction = this.stats.damageReduction / 100;
        const defense = this.stats.defense;
        const actualDamage = Math.max(1, Math.floor(amount * (1 - reduction) - defense * 0.5));

        this.hp = Math.max(0, this.hp - actualDamage);
        this.statistics.totalDamageTaken += actualDamage;
        this.lastCombatTime = Date.now();
        this.inCombat = true;

        if (this.hp <= 0) {
            this.onDeath();
        }

        return actualDamage;
    }

    // Heal
    heal(amount) {
        const actualHeal = Math.min(amount, this.maxHp - this.hp);
        this.hp += actualHeal;
        this.statistics.totalHealing += actualHeal;
        return actualHeal;
    }

    // Restore mana
    restoreMana(amount) {
        const actualRestore = Math.min(amount, this.maxMana - this.mana);
        this.mana += actualRestore;
        return actualRestore;
    }

    // On death
    onDeath() {
        this.statistics.deathCount++;

        // Respawn with 50% resources
        this.hp = Math.floor(this.maxHp * 0.5);
        this.mana = Math.floor(this.maxMana * 0.5);

        if (typeof Game !== 'undefined' && Game.events) {
            Game.events.emit('playerDeath', {});
        }
    }

    // Use health potion
    useHealthPotion() {
        if (this.potions.health <= 0) return false;
        if (this.hp >= this.maxHp) return false;

        this.potions.health--;
        const healAmount = Math.floor(this.maxHp * 0.3);
        this.heal(healAmount);

        return true;
    }

    // Use mana potion
    useManaPotion() {
        if (this.potions.mana <= 0) return false;
        if (this.mana >= this.maxMana) return false;

        this.potions.mana--;
        const restoreAmount = Math.floor(this.maxMana * 0.3);
        this.restoreMana(restoreAmount);

        return true;
    }

    // Equip item
    equipItem(item) {
        if (!item || !item.type) return false;

        const slot = ItemData.ITEM_TYPES[item.type]?.slot || item.type;

        // Check level requirement
        if (item.level && item.level > this.level) {
            return { success: false, reason: 'Level too low' };
        }

        // Store currently equipped item
        const previousItem = this.equipment[slot];

        // Equip new item
        this.equipment[slot] = item;

        // Remove from inventory if it was there
        const invIndex = this.inventory.findIndex(i => i.id === item.id);
        if (invIndex !== -1) {
            this.inventory.splice(invIndex, 1);
        }

        // Put previous item in inventory if it exists
        if (previousItem) {
            this.addToInventory(previousItem);
        }

        // Recalculate stats
        this.recalculateStats();

        return { success: true, previousItem };
    }

    // Unequip item
    unequipItem(slot) {
        const item = this.equipment[slot];
        if (!item) return false;

        if (this.inventory.length >= this.maxInventory) {
            return { success: false, reason: 'Inventory full' };
        }

        this.equipment[slot] = null;
        this.addToInventory(item);
        this.recalculateStats();

        return { success: true, item };
    }

    // Add item to inventory
    addToInventory(item) {
        if (this.inventory.length >= this.maxInventory) {
            return false;
        }

        this.inventory.push(item);
        this.statistics.itemsFound++;

        return true;
    }

    // Remove item from inventory
    removeFromInventory(itemId) {
        const index = this.inventory.findIndex(i => i.id === itemId);
        if (index === -1) return null;

        return this.inventory.splice(index, 1)[0];
    }

    // Sell item
    sellItem(itemId) {
        const item = this.removeFromInventory(itemId);
        if (!item) return false;

        this.gold += item.sellPrice || 1;
        return true;
    }

    // Add buff
    addBuff(buff) {
        const existingIndex = this.buffs.findIndex(b => b.id === buff.id);
        if (existingIndex !== -1) {
            // Refresh duration
            this.buffs[existingIndex].expiresAt = Date.now() + buff.duration * 1000;
        } else {
            this.buffs.push({
                ...buff,
                expiresAt: Date.now() + buff.duration * 1000
            });
        }
        this.recalculateStats();
    }

    // Update buffs/debuffs (call each tick)
    updateBuffs() {
        const now = Date.now();

        // Remove expired buffs
        this.buffs = this.buffs.filter(buff => buff.expiresAt > now);
        this.debuffs = this.debuffs.filter(debuff => debuff.expiresAt > now);

        // Check combat status
        if (this.inCombat && now - this.lastCombatTime > 5000) {
            this.inCombat = false;
        }
    }

    // Regenerate HP and Mana (call each second)
    regenerate(deltaTime) {
        // Only regen out of combat for HP
        if (!this.inCombat && this.hp < this.maxHp) {
            const hpRegen = this.stats.hpRegen * deltaTime;
            this.hp = Math.min(this.maxHp, this.hp + hpRegen);
        }

        // Mana always regens
        if (this.mana < this.maxMana) {
            const manaRegen = this.stats.manaRegen * deltaTime;
            this.mana = Math.min(this.maxMana, this.mana + manaRegen);
        }
    }

    // Add gold
    addGold(amount) {
        const bonusAmount = Math.floor(amount * (1 + this.stats.goldFind / 100));
        this.gold += bonusAmount;
        this.statistics.goldEarned += bonusAmount;
        return bonusAmount;
    }

    // Add gems
    addGems(amount) {
        this.gems += amount;
        return amount;
    }

    // Spend gold
    spendGold(amount) {
        if (this.gold < amount) return false;
        this.gold -= amount;
        return true;
    }

    // Spend gems
    spendGems(amount) {
        if (this.gems < amount) return false;
        this.gems -= amount;
        return true;
    }

    // Get save data
    getSaveData() {
        return {
            name: this.name,
            class: this.class,
            level: this.level,
            title: this.title,
            exp: this.exp,
            expToLevel: this.expToLevel,
            baseStats: this.baseStats,
            hp: this.hp,
            mana: this.mana,
            gold: this.gold,
            gems: this.gems,
            equipment: this.equipment,
            inventory: this.inventory,
            skills: this.skills,
            skillPoints: this.skillPoints,
            equippedSkills: this.equippedSkills,
            potions: this.potions,
            statistics: this.statistics,
            currentZone: this.currentZone,
            unlockedTitles: this.unlockedTitles,
            completedAchievements: this.completedAchievements
        };
    }

    // Load save data
    loadSaveData(data) {
        Object.keys(data).forEach(key => {
            if (this.hasOwnProperty(key)) {
                this[key] = data[key];
            }
        });

        this.recalculateStats();

        // Ensure HP/Mana don't exceed max
        this.hp = Math.min(this.hp, this.maxHp);
        this.mana = Math.min(this.mana, this.maxMana);
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Player };
}
