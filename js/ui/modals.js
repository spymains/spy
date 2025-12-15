// ========================================
// ETERNAL GRIND - Modal System
// ========================================

class ModalManager {
    constructor(game) {
        this.game = game;
        this.container = document.getElementById('modal-container');
        this.content = document.getElementById('modal-content');
        this.isOpen = false;

        this.init();
    }

    // Initialize
    init() {
        // Close on backdrop click
        const backdrop = this.container?.querySelector('.modal-backdrop');
        if (backdrop) {
            backdrop.addEventListener('click', () => this.closeModal());
        }
    }

    // Show modal
    showModal(title, content) {
        if (!this.container || !this.content) return;

        this.content.innerHTML = `
            <div class="modal-header">
                <h2>${title}</h2>
                <button class="modal-close">×</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        `;

        // Close button handler
        const closeBtn = this.content.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeModal());
        }

        this.container.classList.remove('hidden');
        this.isOpen = true;
    }

    // Close modal
    closeModal() {
        if (this.container) {
            this.container.classList.add('hidden');
        }
        this.isOpen = false;
    }

    // Show zones modal
    showZonesModal() {
        const player = this.game.player;
        if (!player) return;

        const zones = Object.values(ZoneData.ZONES);
        const zonesHtml = zones.map(zone => {
            const isUnlocked = player.level >= zone.unlockLevel;
            const isActive = player.currentZone === zone.id;
            const difficulty = ZoneData.getZoneDifficulty(zone.id, player.level);

            const difficultyColors = {
                trivial: '#888',
                easy: '#2ecc71',
                normal: '#f1c40f',
                hard: '#e67e22',
                deadly: '#e74c3c'
            };

            return `
                <div class="zone-card ${!isUnlocked ? 'locked' : ''} ${isActive ? 'active' : ''}"
                     data-zone="${zone.id}">
                    <div class="zone-icon">${zone.icon}</div>
                    <div class="zone-name">${zone.name}</div>
                    <div class="zone-level">Level ${zone.levelRange[0]}-${zone.levelRange[1]}</div>
                    ${isUnlocked ?
                        `<div class="zone-difficulty" style="color: ${difficultyColors[difficulty]}">${difficulty.toUpperCase()}</div>` :
                        `<div class="zone-lock-info">Requires Level ${zone.unlockLevel}</div>`
                    }
                </div>
            `;
        }).join('');

        this.showModal('Select Zone', `<div class="zones-grid">${zonesHtml}</div>`);

        // Add click handlers
        this.content.querySelectorAll('.zone-card:not(.locked)').forEach(card => {
            card.addEventListener('click', () => {
                const zoneId = card.dataset.zone;
                this.selectZone(zoneId);
            });
        });
    }

    // Select zone
    selectZone(zoneId) {
        const player = this.game.player;
        if (!player) return;

        const zone = ZoneData.getZone(zoneId);
        if (!zone) return;

        player.currentZone = zoneId;

        // Update canvas background
        if (this.game.renderer) {
            this.game.renderer.setZoneBackground(zone);
        }

        // Show transition effect
        if (this.game.effects) {
            this.game.effects.zoneTransition(zone.name, () => {
                this.closeModal();
            });
        } else {
            this.closeModal();
        }

        // Emit event
        if (this.game.events) {
            this.game.events.emit('zoneChanged', { zone });
        }
    }

    // Show bosses modal
    showBossesModal() {
        const player = this.game.player;
        if (!player) return;

        const bosses = Object.values(EnemyData.BOSSES);
        const bossesHtml = bosses.map(boss => {
            const zone = ZoneData.getZone(boss.zone);
            const isUnlocked = player.level >= boss.level;

            return `
                <div class="boss-card ${!isUnlocked ? 'locked' : ''}" data-boss="${boss.id}">
                    <div class="boss-icon">${boss.icon}</div>
                    <div class="boss-info">
                        <div class="boss-name">${boss.name}</div>
                        <div class="boss-title">${boss.title}</div>
                        <div class="boss-level">Level ${boss.level} - ${zone?.name || 'Unknown'}</div>
                    </div>
                    <div class="boss-rewards">
                        <h4>Rewards</h4>
                        <div class="boss-loot">
                            <span>🪙 ${Utils.formatNumber(boss.baseGold)}</span>
                            <span>⭐ ${Utils.formatNumber(boss.baseExp)} EXP</span>
                            <span>🎁 ${boss.loot?.guaranteed?.rarity || 'Rare'}+ Loot</span>
                        </div>
                    </div>
                    ${!isUnlocked ? `<div class="zone-lock-info">Requires Level ${boss.level}</div>` : ''}
                </div>
            `;
        }).join('');

        this.showModal('Boss Battles', `<div class="boss-list">${bossesHtml}</div>`);

        // Add click handlers
        this.content.querySelectorAll('.boss-card:not(.locked)').forEach(card => {
            card.addEventListener('click', () => {
                const bossId = card.dataset.boss;
                this.challengeBoss(bossId);
            });
        });
    }

    // Challenge boss
    challengeBoss(bossId) {
        const result = this.game.combatSystem?.challengeBoss(bossId);
        if (result?.success) {
            this.closeModal();
        } else if (result?.reason) {
            this.game.effects?.showToast(result.reason, 'error');
        }
    }

    // Show shop modal
    showShopModal() {
        const player = this.game.player;
        if (!player) return;

        const shopItems = [
            { id: 'health_potion', name: 'Health Potion', icon: '🧪', price: 50, currency: 'gold', type: 'consumable' },
            { id: 'mana_potion', name: 'Mana Potion', icon: '🧪', price: 50, currency: 'gold', type: 'consumable' },
            { id: 'health_potion_5', name: 'Health Potion x5', icon: '🧪', price: 200, currency: 'gold', type: 'consumable', quantity: 5 },
            { id: 'mana_potion_5', name: 'Mana Potion x5', icon: '🧪', price: 200, currency: 'gold', type: 'consumable', quantity: 5 },
            { id: 'silver_chest', name: 'Silver Chest', icon: '🗃️', price: 500, currency: 'gold', type: 'chest' },
            { id: 'gold_chest', name: 'Gold Chest', icon: '📦', price: 100, currency: 'gems', type: 'chest' },
            { id: 'legendary_chest', name: 'Legendary Chest', icon: '🎁', price: 500, currency: 'gems', type: 'chest' },
            { id: 'inventory_slot', name: '+5 Inventory Slots', icon: '🎒', price: 200, currency: 'gems', type: 'upgrade' }
        ];

        const itemsHtml = shopItems.map(item => {
            const currencyIcon = item.currency === 'gold' ? '🪙' : '💎';
            const playerCurrency = item.currency === 'gold' ? player.gold : player.gems;
            const canAfford = playerCurrency >= item.price;

            return `
                <div class="shop-item ${!canAfford ? 'cannot-afford' : ''}" data-item="${item.id}">
                    <div class="shop-item-icon">${item.icon}</div>
                    <div class="shop-item-name">${item.name}</div>
                    <div class="shop-item-price">
                        <span>${currencyIcon}</span>
                        <span>${item.price}</span>
                    </div>
                </div>
            `;
        }).join('');

        const html = `
            <div class="shop-header">
                <span>🪙 ${Utils.formatNumber(player.gold)}</span>
                <span>💎 ${Utils.formatNumber(player.gems)}</span>
            </div>
            <div class="shop-grid">${itemsHtml}</div>
        `;

        this.showModal('Shop', html);

        // Add click handlers
        this.content.querySelectorAll('.shop-item:not(.cannot-afford)').forEach(item => {
            item.addEventListener('click', () => {
                const itemId = item.dataset.item;
                this.purchaseItem(itemId, shopItems.find(i => i.id === itemId));
            });
        });
    }

    // Purchase shop item
    purchaseItem(itemId, item) {
        const player = this.game.player;
        if (!player || !item) return;

        // Check currency
        const spendFunc = item.currency === 'gold' ? 'spendGold' : 'spendGems';
        if (!player[spendFunc](item.price)) {
            this.game.effects?.showToast('Not enough ' + item.currency + '!', 'error');
            return;
        }

        // Apply purchase
        switch (itemId) {
            case 'health_potion':
                player.potions.health++;
                break;
            case 'mana_potion':
                player.potions.mana++;
                break;
            case 'health_potion_5':
                player.potions.health += 5;
                break;
            case 'mana_potion_5':
                player.potions.mana += 5;
                break;
            case 'silver_chest':
                this.game.lootSystem?.openChest('silver');
                break;
            case 'gold_chest':
                this.game.lootSystem?.openChest('gold');
                break;
            case 'legendary_chest':
                this.game.lootSystem?.openChest('legendary');
                break;
            case 'inventory_slot':
                player.maxInventory += 5;
                break;
        }

        this.game.effects?.showToast('Purchased ' + item.name + '!', 'success');
        this.game.ui?.updateAll();

        // Refresh shop modal
        this.showShopModal();
    }

    // Show forge modal
    showForgeModal() {
        const player = this.game.player;
        if (!player) return;

        const html = `
            <div class="forge-section">
                <h3>Upgrade Equipment</h3>
                <p>Combine items of the same rarity to get a higher rarity item!</p>
                <div class="forge-slots">
                    <div class="forge-slot" id="forge-slot-1">+</div>
                    <div class="forge-slot" id="forge-slot-2">+</div>
                    <div class="forge-slot" id="forge-slot-3">+</div>
                    <span class="forge-arrow">→</span>
                    <div class="forge-result">?</div>
                </div>
                <div class="forge-cost">Cost: 1000 🪙</div>
                <button class="forge-btn" disabled>Forge</button>
            </div>
            <div class="forge-section">
                <h3>Salvage Items</h3>
                <p>Break down items into crafting materials.</p>
                <button class="btn-secondary" id="salvage-common">Salvage All Common (🪙)</button>
                <button class="btn-secondary" id="salvage-uncommon">Salvage All Uncommon (🪙)</button>
            </div>
        `;

        this.showModal('Forge', html);

        // Salvage handlers
        document.getElementById('salvage-common')?.addEventListener('click', () => {
            const gold = this.game.inventorySystem?.sellAllByRarity('common') || 0;
            if (gold > 0) {
                this.game.effects?.showToast(`Salvaged for ${gold} gold!`, 'success');
                this.game.ui?.updateAll();
            }
        });

        document.getElementById('salvage-uncommon')?.addEventListener('click', () => {
            const gold = this.game.inventorySystem?.sellAllByRarity('uncommon') || 0;
            if (gold > 0) {
                this.game.effects?.showToast(`Salvaged for ${gold} gold!`, 'success');
                this.game.ui?.updateAll();
            }
        });
    }

    // Show achievements modal
    showAchievementsModal() {
        const player = this.game.player;
        if (!player) return;

        const achievements = [
            { id: 'kills_100', name: 'Centurion', desc: 'Defeat 100 enemies', icon: '⚔️', progress: player.statistics.totalKills, max: 100 },
            { id: 'kills_1000', name: 'Thousand Slayer', desc: 'Defeat 1,000 enemies', icon: '💀', progress: player.statistics.totalKills, max: 1000 },
            { id: 'kills_10000', name: 'Genocide', desc: 'Defeat 10,000 enemies', icon: '☠️', progress: player.statistics.totalKills, max: 10000 },
            { id: 'boss_1', name: 'Boss Slayer', desc: 'Defeat a boss', icon: '👹', progress: player.statistics.bossKills, max: 1 },
            { id: 'boss_10', name: 'Boss Hunter', desc: 'Defeat 10 bosses', icon: '🏆', progress: player.statistics.bossKills, max: 10 },
            { id: 'gold_10000', name: 'Wealthy', desc: 'Earn 10,000 gold', icon: '🪙', progress: player.statistics.goldEarned, max: 10000 },
            { id: 'gold_100000', name: 'Rich', desc: 'Earn 100,000 gold', icon: '💰', progress: player.statistics.goldEarned, max: 100000 },
            { id: 'level_25', name: 'Adventurer', desc: 'Reach level 25', icon: '⭐', progress: player.level, max: 25 },
            { id: 'level_50', name: 'Veteran', desc: 'Reach level 50', icon: '🌟', progress: player.level, max: 50 },
            { id: 'level_100', name: 'Legend', desc: 'Reach level 100', icon: '👑', progress: player.level, max: 100 },
            { id: 'crits_100', name: 'Critical Master', desc: 'Land 100 critical hits', icon: '💥', progress: player.statistics.criticalHits, max: 100 },
            { id: 'quests_10', name: 'Questor', desc: 'Complete 10 quests', icon: '📜', progress: player.statistics.questsCompleted, max: 10 }
        ];

        const achievementsHtml = achievements.map(ach => {
            const isUnlocked = ach.progress >= ach.max;
            const percent = Math.min(100, (ach.progress / ach.max) * 100);

            return `
                <div class="achievement-card ${isUnlocked ? 'unlocked' : ''}">
                    <div class="achievement-icon">${ach.icon}</div>
                    <div class="achievement-info">
                        <h4>${ach.name}</h4>
                        <p>${ach.desc}</p>
                        <div class="achievement-progress">
                            <div class="achievement-progress-fill" style="width: ${percent}%"></div>
                        </div>
                        <span>${Utils.formatNumber(Math.min(ach.progress, ach.max))}/${Utils.formatNumber(ach.max)}</span>
                    </div>
                </div>
            `;
        }).join('');

        this.showModal('Achievements', `<div class="achievement-grid">${achievementsHtml}</div>`);
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ModalManager };
}
