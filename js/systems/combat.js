// ========================================
// ETERNAL GRIND - Combat System
// ========================================

class CombatSystem {
    constructor(game) {
        this.game = game;
        this.player = null;
        this.currentEnemy = null;
        this.isFighting = false;
        this.isAutoBattle = false;
        this.lastAttackTime = 0;
        this.lastEnemyAttackTime = 0;
        this.comboCount = 0;
        this.lastComboTime = 0;
        this.pendingSkillEffects = [];
    }

    // Initialize combat system
    init(player) {
        this.player = player;
    }

    // Start combat with enemy
    startCombat(enemy) {
        this.currentEnemy = {
            ...enemy,
            currentHp: enemy.hp,
            maxHp: enemy.hp,
            buffs: [],
            debuffs: []
        };
        this.isFighting = true;
        this.player.inCombat = true;
        this.player.lastCombatTime = Date.now();

        if (this.game.events) {
            this.game.events.emit('combatStart', { enemy: this.currentEnemy });
        }
    }

    // End combat
    endCombat(victory = true) {
        const enemy = this.currentEnemy;
        this.currentEnemy = null;
        this.isFighting = false;
        this.pendingSkillEffects = [];

        if (victory && enemy) {
            this.onEnemyDefeated(enemy);
        }

        if (this.game.events) {
            this.game.events.emit('combatEnd', { victory, enemy });
        }
    }

    // Update combat (called each frame)
    update(deltaTime) {
        if (!this.isFighting || !this.currentEnemy) return;

        const now = Date.now();

        // Player auto-attack
        const attackInterval = 1000 / this.player.stats.attackSpeed;
        if (now - this.lastAttackTime >= attackInterval) {
            if (this.isAutoBattle) {
                this.playerAttack();
            }
            this.lastAttackTime = now;
        }

        // Enemy attack
        const enemyAttackInterval = 2000; // Enemies attack every 2 seconds
        if (now - this.lastEnemyAttackTime >= enemyAttackInterval) {
            this.enemyAttack();
            this.lastEnemyAttackTime = now;
        }

        // Update combo timeout
        if (this.comboCount > 0 && now - this.lastComboTime > 3000) {
            this.comboCount = 0;
            if (this.game.events) {
                this.game.events.emit('comboReset', {});
            }
        }

        // Process pending skill effects (DOTs, delayed damage, etc.)
        this.processPendingEffects(deltaTime);

        // Update enemy debuffs
        this.updateEnemyDebuffs();
    }

    // Player basic attack
    playerAttack() {
        if (!this.currentEnemy) return null;

        const result = this.calculateDamage(this.player, this.currentEnemy, 'basic');
        this.applyDamageToEnemy(result);

        return result;
    }

    // Player use skill
    playerUseSkill(skillId) {
        if (!this.currentEnemy) return null;

        const skillResult = this.player.useSkill(skillId);
        if (!skillResult.success) return skillResult;

        const skill = skillResult.skill;
        const results = [];

        // Calculate skill damage
        if (skill.damage) {
            const result = this.calculateDamage(this.player, this.currentEnemy, 'skill', skill);
            this.applyDamageToEnemy(result);
            results.push(result);
        }

        // Apply DOT effects
        if (skill.dot) {
            this.pendingSkillEffects.push({
                type: 'dot',
                damage: skill.dot.damage,
                duration: skill.dot.duration,
                interval: 1,
                lastTick: Date.now(),
                source: skill.name
            });
        }

        // Apply stun
        if (skill.stun) {
            this.currentEnemy.stunned = true;
            this.currentEnemy.stunnedUntil = Date.now() + skill.stun * 1000;
        }

        // Apply freeze
        if (skill.freeze) {
            this.currentEnemy.frozen = true;
            this.currentEnemy.frozenUntil = Date.now() + skill.freeze * 1000;
        }

        // Apply debuff
        if (skill.debuff) {
            this.currentEnemy.debuffs.push({
                ...skill.debuff,
                expiresAt: Date.now() + skill.debuff.duration * 1000
            });
        }

        // Apply heal
        if (skill.heal) {
            const healAmount = Math.floor(this.player.maxHp * skill.heal / 100);
            this.player.heal(healAmount);
            results.push({ type: 'heal', amount: healAmount });
        }

        // Apply buff
        if (skill.buff) {
            Object.keys(skill.buff).forEach(stat => {
                if (stat !== 'duration') {
                    this.player.addBuff({
                        id: skill.id + '_' + stat,
                        stat: stat,
                        value: skill.buff[stat],
                        duration: skill.buff.duration,
                        source: skill.name
                    });
                }
            });
        }

        // Emit skill used event
        if (this.game.events) {
            this.game.events.emit('skillUsed', { skill, results });
        }

        return { success: true, results };
    }

    // Calculate damage
    calculateDamage(attacker, defender, type, skill = null) {
        let baseDamage = 0;
        let damageType = 'physical';

        if (type === 'basic' || type === 'skill') {
            // Get weapon damage
            const weapon = attacker.equipment?.weapon;
            if (weapon && weapon.stats) {
                const minDmg = weapon.stats.minDamage || 0;
                const maxDmg = weapon.stats.maxDamage || minDmg;
                baseDamage = Utils.random(minDmg, maxDmg);

                // Add magic damage if applicable
                if (weapon.stats.minMagicDamage) {
                    const minMagic = weapon.stats.minMagicDamage;
                    const maxMagic = weapon.stats.maxMagicDamage || minMagic;
                    baseDamage += Utils.random(minMagic, maxMagic);
                    damageType = 'magical';
                }
            } else {
                // Unarmed damage
                baseDamage = Utils.random(1, 5) + attacker.level;
            }

            // Apply attack power
            baseDamage += attacker.stats?.attackPower || 0;

            // Skill multiplier
            if (skill && skill.damage) {
                baseDamage = Math.floor(baseDamage * skill.damage / 100);
                damageType = skill.damageType || damageType;
            }
        }

        // Apply magic power for magical damage
        if (damageType === 'magical' || damageType === 'fire' || damageType === 'ice' ||
            damageType === 'lightning' || damageType === 'dark' || damageType === 'holy' ||
            damageType === 'arcane') {
            baseDamage += (attacker.stats?.magicPower || 0) * 0.5;
        }

        // Check for critical hit
        let isCrit = false;
        let critChance = attacker.stats?.critChance || CONSTANTS.BASE_CRIT_CHANCE;

        // Guaranteed crit for certain skills
        if (skill && skill.guaranteedCrit) {
            isCrit = true;
        } else {
            isCrit = Math.random() * 100 < critChance;
        }

        // Apply crit damage
        if (isCrit) {
            const critMultiplier = (attacker.stats?.critDamage || 200) / 100;
            baseDamage = Math.floor(baseDamage * critMultiplier);
            attacker.statistics && attacker.statistics.criticalHits++;
        }

        // Apply defender's defense
        let defense = defender.defense || 0;

        // Apply penetration from skill
        if (skill && skill.penetration) {
            defense = Math.floor(defense * (1 - skill.penetration / 100));
        }

        // Apply debuffs on defender
        if (defender.debuffs) {
            defender.debuffs.forEach(debuff => {
                if (debuff.stat === 'defense') {
                    defense = Math.floor(defense * (1 + debuff.value / 100));
                }
            });
        }

        // Calculate final damage
        let finalDamage = Math.max(1, baseDamage - Math.floor(defense * 0.5));

        // Check for miss (evasion)
        let isMiss = false;
        if (defender.stats?.evasion) {
            isMiss = Math.random() * 100 < defender.stats.evasion;
        }

        if (isMiss) {
            finalDamage = 0;
        }

        // Update statistics
        if (attacker.statistics) {
            attacker.statistics.totalDamageDealt += finalDamage;
            if (finalDamage > attacker.statistics.highestHit) {
                attacker.statistics.highestHit = finalDamage;
            }
        }

        return {
            damage: finalDamage,
            isCrit,
            isMiss,
            damageType,
            skill: skill?.name || 'Basic Attack'
        };
    }

    // Apply damage to enemy
    applyDamageToEnemy(result) {
        if (!this.currentEnemy || result.isMiss) {
            this.showFloatingText('MISS', 'miss');
            return;
        }

        this.currentEnemy.currentHp -= result.damage;

        // Life steal
        if (this.player.stats.lifeSteal > 0) {
            const healAmount = Math.floor(result.damage * this.player.stats.lifeSteal / 100);
            this.player.heal(healAmount);
        }

        // Update combo
        this.comboCount++;
        this.lastComboTime = Date.now();

        // Show damage number
        const textType = result.isCrit ? 'critical' : 'damage';
        this.showFloatingText(result.damage, textType);

        // Emit damage event
        if (this.game.events) {
            this.game.events.emit('damageDealt', {
                damage: result.damage,
                isCrit: result.isCrit,
                target: 'enemy',
                combo: this.comboCount
            });
        }

        // Check if enemy died
        if (this.currentEnemy.currentHp <= 0) {
            this.endCombat(true);
        }
    }

    // Enemy attack
    enemyAttack() {
        if (!this.currentEnemy || !this.player) return;

        // Check if stunned or frozen
        const now = Date.now();
        if (this.currentEnemy.stunned && this.currentEnemy.stunnedUntil > now) return;
        if (this.currentEnemy.frozen && this.currentEnemy.frozenUntil > now) return;

        // Clear expired stun/freeze
        if (this.currentEnemy.stunnedUntil <= now) this.currentEnemy.stunned = false;
        if (this.currentEnemy.frozenUntil <= now) this.currentEnemy.frozen = false;

        // Calculate enemy damage
        const minDmg = this.currentEnemy.damage[0];
        const maxDmg = this.currentEnemy.damage[1];
        let damage = Utils.random(minDmg, maxDmg);

        // Apply enemy debuffs
        if (this.currentEnemy.debuffs) {
            this.currentEnemy.debuffs.forEach(debuff => {
                if (debuff.stat === 'damage' || debuff.stat === 'all') {
                    damage = Math.floor(damage * (1 + debuff.value / 100));
                }
            });
        }

        // Check for player evasion
        if (Math.random() * 100 < this.player.stats.evasion) {
            this.showFloatingText('DODGE', 'miss', true);
            return;
        }

        // Apply damage to player
        const actualDamage = this.player.takeDamage(damage);

        // Show damage number
        this.showFloatingText(actualDamage, 'damage', true);

        // Emit event
        if (this.game.events) {
            this.game.events.emit('damageTaken', {
                damage: actualDamage,
                source: this.currentEnemy.name
            });
        }

        // Check player death
        if (this.player.hp <= 0) {
            this.endCombat(false);
        }
    }

    // Process pending effects (DOTs, etc.)
    processPendingEffects(deltaTime) {
        const now = Date.now();

        this.pendingSkillEffects = this.pendingSkillEffects.filter(effect => {
            if (effect.type === 'dot') {
                // Check if it's time for next tick
                if (now - effect.lastTick >= effect.interval * 1000) {
                    // Apply DOT damage
                    const damage = Math.floor(effect.damage * this.player.stats.attackPower / 100);
                    if (this.currentEnemy) {
                        this.currentEnemy.currentHp -= damage;
                        this.showFloatingText(damage, 'damage');

                        if (this.currentEnemy.currentHp <= 0) {
                            this.endCombat(true);
                        }
                    }

                    effect.lastTick = now;
                    effect.duration -= effect.interval;
                }

                return effect.duration > 0;
            }

            return false;
        });
    }

    // Update enemy debuffs
    updateEnemyDebuffs() {
        if (!this.currentEnemy) return;

        const now = Date.now();
        this.currentEnemy.debuffs = this.currentEnemy.debuffs.filter(
            debuff => debuff.expiresAt > now
        );
    }

    // On enemy defeated
    onEnemyDefeated(enemy) {
        // Update statistics
        this.player.statistics.totalKills++;

        if (enemy.isBoss) {
            this.player.statistics.bossKills++;
        }

        // Grant rewards
        this.player.gainExp(enemy.exp);
        this.player.addGold(enemy.gold);

        // Generate loot
        const loot = this.game.lootSystem?.generateLoot(enemy);

        // Emit event
        if (this.game.events) {
            this.game.events.emit('enemyDefeated', {
                enemy,
                exp: enemy.exp,
                gold: enemy.gold,
                loot
            });
        }

        // Update quests
        if (this.game.questSystem) {
            this.game.questSystem.updateProgress('kill', enemy.id, 1);
            if (enemy.isBoss) {
                this.game.questSystem.updateProgress('boss', enemy.id, 1);
            }
        }

        return { exp: enemy.exp, gold: enemy.gold, loot };
    }

    // Show floating combat text
    showFloatingText(text, type, isPlayerTarget = false) {
        if (this.game.effects) {
            this.game.effects.showFloatingText(text, type, isPlayerTarget);
        }
    }

    // Toggle auto battle
    toggleAutoBattle() {
        this.isAutoBattle = !this.isAutoBattle;

        if (this.game.events) {
            this.game.events.emit('autoBattleToggle', { enabled: this.isAutoBattle });
        }

        return this.isAutoBattle;
    }

    // Spawn next enemy
    spawnNextEnemy() {
        if (this.isFighting) return;

        const zone = ZoneData.getZone(this.player.currentZone);
        if (!zone) return;

        // Determine enemy type (normal, elite, champion)
        let enemyType = 'normal';
        const roll = Math.random() * 100;
        if (roll < zone.championChance) {
            enemyType = 'champion';
        } else if (roll < zone.eliteChance) {
            enemyType = 'elite';
        }

        // Get random enemy from zone
        const baseEnemy = EnemyData.getRandomEnemy(this.player.currentZone);
        if (!baseEnemy) return;

        // Scale enemy to zone/player level
        const enemyLevel = ZoneData.getEnemyLevel(zone, this.player.level);
        const scaledEnemy = EnemyData.scaleEnemy(baseEnemy, enemyLevel);

        // Apply type modifiers
        const typeMods = EnemyData.ENEMY_TYPES[enemyType];
        scaledEnemy.hp = Math.floor(scaledEnemy.hp * typeMods.hpMod);
        scaledEnemy.maxHp = scaledEnemy.hp;
        scaledEnemy.damage = [
            Math.floor(scaledEnemy.damage[0] * typeMods.damageMod),
            Math.floor(scaledEnemy.damage[1] * typeMods.damageMod)
        ];
        scaledEnemy.exp = Math.floor(scaledEnemy.exp * typeMods.expMod);
        scaledEnemy.gold = Math.floor(scaledEnemy.gold * typeMods.goldMod);
        scaledEnemy.type = enemyType;

        // Start combat
        this.startCombat(scaledEnemy);
    }

    // Challenge boss
    challengeBoss(bossId) {
        const boss = EnemyData.BOSSES[bossId];
        if (!boss) return false;

        // Check level requirement
        if (this.player.level < boss.level) {
            return { success: false, reason: 'Level too low' };
        }

        // Scale boss to player level
        const scaleFactor = 1 + Math.max(0, this.player.level - boss.level) * 0.05;

        const scaledBoss = {
            ...boss,
            hp: Math.floor(boss.baseHp * scaleFactor),
            maxHp: Math.floor(boss.baseHp * scaleFactor),
            damage: [
                Math.floor(boss.baseDamage[0] * scaleFactor),
                Math.floor(boss.baseDamage[1] * scaleFactor)
            ],
            defense: Math.floor(boss.defense * scaleFactor),
            exp: Math.floor(boss.baseExp * scaleFactor),
            gold: Math.floor(boss.baseGold * scaleFactor),
            isBoss: true,
            type: 'boss',
            level: Math.max(boss.level, this.player.level)
        };

        this.startCombat(scaledBoss);
        return { success: true };
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CombatSystem };
}
