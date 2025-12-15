// ========================================
// ETERNAL GRIND - Loot System
// ========================================

class LootSystem {
    constructor(game) {
        this.game = game;
        this.player = null;
        this.pendingLoot = [];
    }

    // Initialize
    init(player) {
        this.player = player;
    }

    // Generate loot from enemy
    generateLoot(enemy) {
        if (!enemy || !this.player) return [];

        const loot = [];
        const dropTable = enemy.dropTable || { tier: 1, bonusChance: 0 };

        // Base drop chance (increases with enemy type)
        let dropChance = 30; // 30% base chance
        if (enemy.type === 'elite') dropChance = 60;
        if (enemy.type === 'champion') dropChance = 80;
        if (enemy.type === 'boss') dropChance = 100;

        // Apply bonus chance from drop table
        dropChance += dropTable.bonusChance;

        // Roll for item drop
        if (Math.random() * 100 < dropChance) {
            const rarity = this.rollRarity(enemy);
            const item = ItemGenerator.generateItem(dropTable.tier, rarity);

            if (item) {
                loot.push(item);

                // Boss guaranteed drops
                if (enemy.isBoss && enemy.loot) {
                    if (enemy.loot.guaranteed) {
                        const guaranteedItem = ItemGenerator.generateItemOfType(
                            enemy.loot.guaranteed.type,
                            enemy.loot.guaranteed.tier,
                            enemy.loot.guaranteed.rarity
                        );
                        if (guaranteedItem) {
                            loot.push(guaranteedItem);
                        }
                    }

                    // Bonus drops for bosses
                    for (let i = 0; i < (enemy.loot.bonusDrops || 0); i++) {
                        const bonusItem = ItemGenerator.generateItem(
                            dropTable.tier,
                            enemy.loot.bonusRarity || rarity
                        );
                        if (bonusItem) {
                            loot.push(bonusItem);
                        }
                    }
                }
            }
        }

        // Chance for collectible drop (for quests)
        if (Math.random() < 0.2) {
            const collectibles = QuestData.COLLECTIBLES[this.player.currentZone];
            if (collectibles && collectibles.length > 0) {
                const collectible = Utils.randomElement(collectibles);
                loot.push({
                    id: Utils.generateId(),
                    type: 'collectible',
                    name: collectible,
                    icon: '📦',
                    rarity: 'common'
                });

                // Update quest progress for collectibles
                if (this.game.questSystem) {
                    this.game.questSystem.updateProgress('collect', collectible, 1);
                }
            }
        }

        // Add loot to pending
        if (loot.length > 0) {
            this.pendingLoot.push(...loot);
        }

        return loot;
    }

    // Roll for rarity
    rollRarity(enemy) {
        // Base rarity weights
        const weights = { ...CONSTANTS.RARITY_WEIGHTS };

        // Bonus luck from player
        const bonusLuck = this.player.stats?.goldFind || 0; // Use gold find as luck

        // Enemy type bonuses
        if (enemy.type === 'elite') {
            weights.rare *= 2;
            weights.epic *= 1.5;
        }
        if (enemy.type === 'champion') {
            weights.rare *= 3;
            weights.epic *= 2;
            weights.legendary *= 1.5;
        }
        if (enemy.type === 'boss') {
            weights.epic *= 3;
            weights.legendary *= 2;
            weights.mythic *= 1.5;
        }

        // Apply luck bonus
        Object.keys(weights).forEach(rarity => {
            if (rarity !== 'common') {
                weights[rarity] *= (1 + bonusLuck / 100);
            }
        });

        // Weighted random selection
        const rarities = Object.keys(weights);
        const weightValues = rarities.map(r => weights[r]);
        return Utils.weightedRandom(rarities, weightValues);
    }

    // Collect all pending loot
    collectLoot() {
        if (!this.player || this.pendingLoot.length === 0) return [];

        const collected = [];
        const overflow = [];

        this.pendingLoot.forEach(item => {
            // Skip collectibles (they're auto-collected)
            if (item.type === 'collectible') {
                collected.push(item);
                return;
            }

            // Try to add to inventory
            if (this.player.inventory.length < this.player.maxInventory) {
                this.player.addToInventory(item);
                collected.push(item);

                // Check for legendary+ drops for achievements
                if (['legendary', 'mythic', 'divine'].includes(item.rarity)) {
                    if (this.game.events) {
                        this.game.events.emit('rareLootFound', { item });
                    }
                }
            } else {
                overflow.push(item);
            }
        });

        // Clear pending loot
        this.pendingLoot = overflow;

        if (overflow.length > 0 && this.game.events) {
            this.game.events.emit('inventoryFull', { overflow });
        }

        return collected;
    }

    // Auto-sell low quality loot
    autoSellLoot(maxRarity = 'common') {
        const rarityOrder = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic', 'divine'];
        const maxIndex = rarityOrder.indexOf(maxRarity);
        if (maxIndex === -1) return 0;

        let totalGold = 0;
        const newPending = [];

        this.pendingLoot.forEach(item => {
            const itemIndex = rarityOrder.indexOf(item.rarity);
            if (itemIndex <= maxIndex && item.sellPrice) {
                totalGold += item.sellPrice;
            } else {
                newPending.push(item);
            }
        });

        this.pendingLoot = newPending;

        if (totalGold > 0) {
            this.player.addGold(totalGold);
        }

        return totalGold;
    }

    // Get pending loot
    getPendingLoot() {
        return this.pendingLoot;
    }

    // Clear pending loot
    clearPendingLoot() {
        this.pendingLoot = [];
    }

    // Generate a chest/reward box
    generateChest(type = 'normal') {
        const chestConfig = {
            normal: { count: 3, tier: 1, rarityBoost: 0 },
            silver: { count: 4, tier: 2, rarityBoost: 10 },
            gold: { count: 5, tier: 3, rarityBoost: 25 },
            legendary: { count: 6, tier: 4, rarityBoost: 50, guaranteedRarity: 'legendary' },
            mythic: { count: 8, tier: 5, rarityBoost: 100, guaranteedRarity: 'mythic' }
        };

        const config = chestConfig[type] || chestConfig.normal;
        const loot = [];

        // Generate guaranteed item if applicable
        if (config.guaranteedRarity) {
            const guaranteedItem = ItemGenerator.generateItem(config.tier, config.guaranteedRarity);
            if (guaranteedItem) loot.push(guaranteedItem);
        }

        // Generate remaining items
        for (let i = loot.length; i < config.count; i++) {
            const item = ItemGenerator.generateItem(config.tier);
            if (item) loot.push(item);
        }

        // Add gold
        const goldAmount = Utils.random(100, 500) * config.tier;
        loot.push({
            type: 'currency',
            currencyType: 'gold',
            amount: goldAmount,
            icon: '🪙'
        });

        return loot;
    }

    // Open a chest and add loot
    openChest(type = 'normal') {
        const loot = this.generateChest(type);

        loot.forEach(item => {
            if (item.type === 'currency') {
                if (item.currencyType === 'gold') {
                    this.player.addGold(item.amount);
                } else if (item.currencyType === 'gems') {
                    this.player.addGems(item.amount);
                }
            } else {
                this.pendingLoot.push(item);
            }
        });

        if (this.game.events) {
            this.game.events.emit('chestOpened', { type, loot });
        }

        return loot;
    }

    // Get save data
    getSaveData() {
        return {
            pendingLoot: this.pendingLoot
        };
    }

    // Load save data
    loadSaveData(data) {
        if (data.pendingLoot) {
            this.pendingLoot = data.pendingLoot;
        }
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LootSystem };
}
