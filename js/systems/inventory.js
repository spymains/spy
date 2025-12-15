// ========================================
// ETERNAL GRIND - Inventory System
// ========================================

class InventorySystem {
    constructor(game) {
        this.game = game;
        this.player = null;
        this.selectedItem = null;
        this.compareItem = null;
    }

    // Initialize
    init(player) {
        this.player = player;
    }

    // Get inventory
    getInventory() {
        return this.player?.inventory || [];
    }

    // Get equipment
    getEquipment() {
        return this.player?.equipment || {};
    }

    // Add item to inventory
    addItem(item) {
        if (!this.player) return false;

        if (this.player.inventory.length >= this.player.maxInventory) {
            if (this.game.events) {
                this.game.events.emit('inventoryFull', { item });
            }
            return false;
        }

        this.player.addToInventory(item);

        if (this.game.events) {
            this.game.events.emit('itemAdded', { item });
        }

        return true;
    }

    // Remove item from inventory
    removeItem(itemId) {
        if (!this.player) return null;
        return this.player.removeFromInventory(itemId);
    }

    // Equip item
    equipItem(item) {
        if (!this.player || !item) return false;

        const result = this.player.equipItem(item);

        if (result.success) {
            if (this.game.events) {
                this.game.events.emit('itemEquipped', { item, previousItem: result.previousItem });
            }
        }

        return result;
    }

    // Unequip item from slot
    unequipItem(slot) {
        if (!this.player) return false;

        const result = this.player.unequipItem(slot);

        if (result.success) {
            if (this.game.events) {
                this.game.events.emit('itemUnequipped', { item: result.item, slot });
            }
        }

        return result;
    }

    // Sell item
    sellItem(itemId) {
        if (!this.player) return false;

        const item = this.player.inventory.find(i => i.id === itemId);
        if (!item) return false;

        const price = item.sellPrice || 1;

        if (this.player.sellItem(itemId)) {
            if (this.game.events) {
                this.game.events.emit('itemSold', { item, price });
            }
            return true;
        }

        return false;
    }

    // Sell all items of a rarity or lower
    sellAllByRarity(maxRarity) {
        if (!this.player) return 0;

        const rarityOrder = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic', 'divine'];
        const maxIndex = rarityOrder.indexOf(maxRarity);
        if (maxIndex === -1) return 0;

        let totalGold = 0;
        const itemsToSell = this.player.inventory.filter(item => {
            const itemIndex = rarityOrder.indexOf(item.rarity);
            return itemIndex <= maxIndex;
        });

        itemsToSell.forEach(item => {
            if (this.player.sellItem(item.id)) {
                totalGold += item.sellPrice || 1;
            }
        });

        if (this.game.events && totalGold > 0) {
            this.game.events.emit('bulkSold', { count: itemsToSell.length, totalGold });
        }

        return totalGold;
    }

    // Sort inventory
    sortInventory(sortBy = 'rarity') {
        if (!this.player) return;

        const rarityOrder = ['divine', 'mythic', 'legendary', 'epic', 'rare', 'uncommon', 'common'];

        switch (sortBy) {
            case 'rarity':
                this.player.inventory.sort((a, b) => {
                    const aIndex = rarityOrder.indexOf(a.rarity);
                    const bIndex = rarityOrder.indexOf(b.rarity);
                    return aIndex - bIndex;
                });
                break;
            case 'type':
                this.player.inventory.sort((a, b) => a.type.localeCompare(b.type));
                break;
            case 'level':
                this.player.inventory.sort((a, b) => (b.level || 0) - (a.level || 0));
                break;
            case 'value':
                this.player.inventory.sort((a, b) => (b.sellPrice || 0) - (a.sellPrice || 0));
                break;
        }

        if (this.game.events) {
            this.game.events.emit('inventorySorted', { sortBy });
        }
    }

    // Get item comparison
    compareItems(item1, item2) {
        if (!item1 || !item2) return null;

        const comparison = {};
        const allStats = new Set([
            ...Object.keys(item1.stats || {}),
            ...Object.keys(item2.stats || {})
        ]);

        allStats.forEach(stat => {
            const val1 = item1.stats?.[stat] || 0;
            const val2 = item2.stats?.[stat] || 0;
            comparison[stat] = {
                item1: val1,
                item2: val2,
                diff: val1 - val2
            };
        });

        return comparison;
    }

    // Check if item is equipped
    isEquipped(itemId) {
        if (!this.player) return false;

        return Object.values(this.player.equipment).some(item => item && item.id === itemId);
    }

    // Get equipped item in slot
    getEquippedItem(slot) {
        return this.player?.equipment[slot] || null;
    }

    // Check if player can equip item
    canEquip(item) {
        if (!this.player || !item) return { canEquip: false, reason: 'Invalid item' };

        // Check level requirement
        if (item.level && item.level > this.player.level) {
            return { canEquip: false, reason: `Requires level ${item.level}` };
        }

        return { canEquip: true };
    }

    // Get item tooltip data
    getItemTooltipData(item) {
        if (!item) return null;

        const equippedItem = this.getEquippedItem(item.type);
        const comparison = equippedItem ? this.compareItems(item, equippedItem) : null;

        return {
            item,
            equippedItem,
            comparison,
            canEquip: this.canEquip(item)
        };
    }

    // Get inventory stats
    getInventoryStats() {
        if (!this.player) return null;

        const stats = {
            used: this.player.inventory.length,
            max: this.player.maxInventory,
            totalValue: 0,
            byRarity: {},
            byType: {}
        };

        this.player.inventory.forEach(item => {
            stats.totalValue += item.sellPrice || 0;

            stats.byRarity[item.rarity] = (stats.byRarity[item.rarity] || 0) + 1;
            stats.byType[item.type] = (stats.byType[item.type] || 0) + 1;
        });

        return stats;
    }

    // Auto-equip best items
    autoEquip() {
        if (!this.player) return;

        const slots = ['weapon', 'helmet', 'armor', 'gloves', 'boots', 'ring', 'amulet'];
        let equipped = 0;

        slots.forEach(slot => {
            const currentItem = this.player.equipment[slot];
            const currentScore = currentItem ? this.calculateItemScore(currentItem) : 0;

            // Find best item for slot in inventory
            let bestItem = null;
            let bestScore = currentScore;

            this.player.inventory.forEach(item => {
                if (item.type === slot && this.canEquip(item).canEquip) {
                    const score = this.calculateItemScore(item);
                    if (score > bestScore) {
                        bestScore = score;
                        bestItem = item;
                    }
                }
            });

            if (bestItem) {
                this.equipItem(bestItem);
                equipped++;
            }
        });

        if (this.game.events) {
            this.game.events.emit('autoEquipped', { count: equipped });
        }

        return equipped;
    }

    // Calculate item "power score" for comparison
    calculateItemScore(item) {
        if (!item || !item.stats) return 0;

        let score = 0;

        // Weight different stats
        const weights = {
            minDamage: 2,
            maxDamage: 2,
            minMagicDamage: 2,
            maxMagicDamage: 2,
            defense: 1.5,
            strength: 1,
            vitality: 1,
            agility: 1,
            intelligence: 1,
            critChance: 3,
            critDamage: 0.5,
            attackPower: 1.5,
            magicPower: 1.5,
            maxHp: 0.1,
            maxMana: 0.1,
            lifeSteal: 5,
            attackSpeed: 2,
            evasion: 3,
            damageReduction: 4
        };

        Object.keys(item.stats).forEach(stat => {
            const weight = weights[stat] || 1;
            score += item.stats[stat] * weight;
        });

        // Bonus for special effects
        if (item.specialEffect) {
            score += 50;
        }

        // Rarity bonus
        const rarityBonus = {
            common: 0,
            uncommon: 10,
            rare: 25,
            epic: 50,
            legendary: 100,
            mythic: 200,
            divine: 500
        };
        score += rarityBonus[item.rarity] || 0;

        return score;
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { InventorySystem };
}
