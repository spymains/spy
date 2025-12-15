// ========================================
// ETERNAL GRIND - UI System
// ========================================

class UIManager {
    constructor(game) {
        this.game = game;
        this.currentScreen = 'main-menu';
        this.currentTab = 'quests';
        this.tooltipElement = null;
        this.selectedSkillSlot = null;

        this.init();
    }

    // Initialize UI
    init() {
        this.setupMenuButtons();
        this.setupCharacterCreation();
        this.setupTabs();
        this.setupSkillBar();
        this.setupNavigation();
        this.setupKeyboardShortcuts();
        this.createTooltip();
    }

    // Setup menu buttons
    setupMenuButtons() {
        const newGameBtn = document.getElementById('new-game-btn');
        const continueBtn = document.getElementById('continue-btn');

        if (newGameBtn) {
            newGameBtn.addEventListener('click', () => {
                this.showScreen('character-creation');
            });
        }

        if (continueBtn) {
            continueBtn.addEventListener('click', () => {
                if (this.game.loadGame()) {
                    this.showScreen('game-screen');
                }
            });
        }

        // Check for save data
        if (Utils.loadFromStorage('eternalgrind_save')) {
            if (continueBtn) continueBtn.style.display = 'flex';
        }
    }

    // Setup character creation
    setupCharacterCreation() {
        const classCards = document.querySelectorAll('.class-card');
        const nameInput = document.getElementById('hero-name');
        const startBtn = document.getElementById('start-game-btn');

        let selectedClass = null;

        classCards.forEach(card => {
            card.addEventListener('click', () => {
                classCards.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                selectedClass = card.dataset.class;
                this.updateStartButton(startBtn, selectedClass, nameInput.value);
            });
        });

        if (nameInput) {
            nameInput.addEventListener('input', () => {
                this.updateStartButton(startBtn, selectedClass, nameInput.value);
            });
        }

        if (startBtn) {
            startBtn.addEventListener('click', () => {
                if (selectedClass && nameInput.value.trim()) {
                    this.game.startNewGame(nameInput.value.trim(), selectedClass);
                    this.showScreen('game-screen');
                }
            });
        }
    }

    // Update start button state
    updateStartButton(btn, selectedClass, name) {
        if (btn) {
            btn.disabled = !(selectedClass && name.trim());
        }
    }

    // Setup tab navigation
    setupTabs() {
        const tabBtns = document.querySelectorAll('.tab-btn');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.dataset.tab;
                this.switchTab(tab);
            });
        });
    }

    // Switch tab
    switchTab(tabName) {
        // Update buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        // Update panels
        document.querySelectorAll('.tab-panel').forEach(panel => {
            panel.classList.toggle('active', panel.id === `${tabName}-panel`);
        });

        this.currentTab = tabName;

        // Refresh tab content
        this.refreshTabContent(tabName);
    }

    // Refresh tab content
    refreshTabContent(tabName) {
        switch (tabName) {
            case 'quests':
                this.updateQuestList();
                break;
            case 'inventory':
                this.updateInventory();
                break;
            case 'skills':
                this.updateSkillTree();
                break;
            case 'stats':
                this.updateStatsDisplay();
                break;
        }
    }

    // Setup skill bar
    setupSkillBar() {
        const skillSlots = document.querySelectorAll('.skill-slot');
        const potionSlots = document.querySelectorAll('.potion-slot');

        skillSlots.forEach(slot => {
            slot.addEventListener('click', () => {
                const slotNum = parseInt(slot.dataset.slot);
                this.useSkill(slotNum);
            });
        });

        potionSlots.forEach(slot => {
            slot.addEventListener('click', () => {
                const potionType = slot.dataset.potion;
                this.usePotion(potionType);
            });
        });
    }

    // Use skill from slot
    useSkill(slotNum) {
        if (!this.game.player) return;

        const skillId = this.game.player.equippedSkills[slotNum - 1];
        if (skillId) {
            this.game.combatSystem.playerUseSkill(skillId);
        }
    }

    // Use potion
    usePotion(type) {
        if (!this.game.player) return;

        if (type === 'health') {
            if (this.game.player.useHealthPotion()) {
                this.updatePotionCounts();
                this.game.effects?.showFloatingText('Healed!', 'heal', true);
            }
        } else if (type === 'mana') {
            if (this.game.player.useManaPotion()) {
                this.updatePotionCounts();
                this.game.effects?.showFloatingText('Mana Restored!', 'mana', true);
            }
        }
    }

    // Setup navigation buttons
    setupNavigation() {
        const navBtns = document.querySelectorAll('.nav-btn');

        navBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                this.handleNavAction(action);
            });
        });

        // Quest button
        const getQuestBtn = document.getElementById('get-quest-btn');
        if (getQuestBtn) {
            getQuestBtn.addEventListener('click', () => {
                this.game.questSystem?.getNewQuest();
                this.updateQuestList();
            });
        }
    }

    // Handle navigation action
    handleNavAction(action) {
        switch (action) {
            case 'zones':
                this.game.modals?.showZonesModal();
                break;
            case 'bosses':
                this.game.modals?.showBossesModal();
                break;
            case 'shop':
                this.game.modals?.showShopModal();
                break;
            case 'forge':
                this.game.modals?.showForgeModal();
                break;
            case 'achievements':
                this.game.modals?.showAchievementsModal();
                break;
        }
    }

    // Setup keyboard shortcuts
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Don't handle if typing in input
            if (e.target.tagName === 'INPUT') return;

            // Skill keys 1-5
            if (e.key >= '1' && e.key <= '5') {
                this.useSkill(parseInt(e.key));
            }

            // R for ultimate
            if (e.key.toLowerCase() === 'r') {
                this.useSkill(6);
            }

            // Q for health potion
            if (e.key.toLowerCase() === 'q') {
                this.usePotion('health');
            }

            // E for mana potion
            if (e.key.toLowerCase() === 'e') {
                this.usePotion('mana');
            }

            // Space for auto battle toggle
            if (e.key === ' ') {
                e.preventDefault();
                this.game.combatSystem?.toggleAutoBattle();
            }

            // Escape to close modals
            if (e.key === 'Escape') {
                this.game.modals?.closeModal();
            }
        });
    }

    // Create tooltip element
    createTooltip() {
        this.tooltipElement = document.createElement('div');
        this.tooltipElement.className = 'item-tooltip';
        this.tooltipElement.style.display = 'none';
        document.body.appendChild(this.tooltipElement);
    }

    // Show item tooltip
    showItemTooltip(item, x, y) {
        if (!this.tooltipElement || !item) return;

        const stats = item.stats || {};
        let statsHtml = '';

        Object.keys(stats).forEach(stat => {
            const value = stats[stat];
            const displayName = this.getStatDisplayName(stat);
            const sign = value >= 0 ? '+' : '';
            statsHtml += `
                <div class="tooltip-stat">
                    <span class="tooltip-stat-name">${displayName}</span>
                    <span class="tooltip-stat-value">${sign}${value}</span>
                </div>
            `;
        });

        let specialHtml = '';
        if (item.specialEffect) {
            specialHtml = `
                <div class="tooltip-bonus">
                    <div class="tooltip-bonus-text">${item.specialEffect.name}: ${item.specialEffect.description}</div>
                </div>
            `;
        }

        this.tooltipElement.innerHTML = `
            <div class="tooltip-header">
                <span class="tooltip-icon">${item.icon || '📦'}</span>
                <span class="tooltip-name ${item.rarity}">${item.name}</span>
            </div>
            <div class="tooltip-type">${Utils.getRarityName(item.rarity)} ${item.type}</div>
            <div class="tooltip-stats">${statsHtml}</div>
            ${specialHtml}
            ${item.level ? `<div class="tooltip-requirements">Requires Level ${item.level}</div>` : ''}
        `;

        // Position tooltip
        const rect = this.tooltipElement.getBoundingClientRect();
        const maxX = window.innerWidth - 270;
        const maxY = window.innerHeight - rect.height - 20;

        this.tooltipElement.style.left = `${Math.min(x + 10, maxX)}px`;
        this.tooltipElement.style.top = `${Math.min(y + 10, maxY)}px`;
        this.tooltipElement.style.display = 'block';
    }

    // Hide tooltip
    hideTooltip() {
        if (this.tooltipElement) {
            this.tooltipElement.style.display = 'none';
        }
    }

    // Get stat display name
    getStatDisplayName(stat) {
        const names = {
            minDamage: 'Min Damage',
            maxDamage: 'Max Damage',
            minMagicDamage: 'Min Magic Damage',
            maxMagicDamage: 'Max Magic Damage',
            defense: 'Defense',
            strength: 'Strength',
            vitality: 'Vitality',
            agility: 'Agility',
            intelligence: 'Intelligence',
            critChance: 'Critical Chance',
            critDamage: 'Critical Damage',
            attackPower: 'Attack Power',
            magicPower: 'Magic Power',
            maxHp: 'Max HP',
            maxMana: 'Max Mana',
            lifeSteal: 'Life Steal',
            attackSpeed: 'Attack Speed',
            evasion: 'Evasion',
            damageReduction: 'Damage Reduction',
            goldFind: 'Gold Find',
            hpRegen: 'HP Regen',
            manaRegen: 'Mana Regen'
        };
        return names[stat] || stat;
    }

    // Show screen
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screenId;
        }
    }

    // Update all UI
    updateAll() {
        this.updatePlayerBars();
        this.updateCurrency();
        this.updatePotionCounts();
        this.updateEnemyInfo();
        this.refreshTabContent(this.currentTab);
    }

    // Update player bars
    updatePlayerBars() {
        const player = this.game.player;
        if (!player) return;

        // HP bar
        const hpFill = document.getElementById('hp-fill');
        const hpText = document.getElementById('hp-text');
        if (hpFill && hpText) {
            hpFill.style.width = `${(player.hp / player.maxHp) * 100}%`;
            hpText.textContent = `${Math.floor(player.hp)}/${player.maxHp}`;
        }

        // Mana bar
        const manaFill = document.getElementById('mana-fill');
        const manaText = document.getElementById('mana-text');
        if (manaFill && manaText) {
            manaFill.style.width = `${(player.mana / player.maxMana) * 100}%`;
            manaText.textContent = `${Math.floor(player.mana)}/${player.maxMana}`;
        }

        // EXP bar
        const expFill = document.getElementById('exp-fill');
        const expText = document.getElementById('exp-text');
        if (expFill && expText) {
            expFill.style.width = `${(player.exp / player.expToLevel) * 100}%`;
            expText.textContent = `${Utils.formatNumber(player.exp)}/${Utils.formatNumber(player.expToLevel)}`;
        }

        // Level
        const levelEl = document.getElementById('player-level');
        if (levelEl) {
            levelEl.textContent = `Lv.${player.level}`;
        }

        // Class icon
        const classIcon = document.getElementById('player-class-icon');
        if (classIcon) {
            const icons = {
                warrior: '🗡️',
                mage: '🧙',
                rogue: '🥷',
                ranger: '🏹',
                paladin: '⚔️',
                necromancer: '💀'
            };
            classIcon.textContent = icons[player.class] || '⚔️';
        }
    }

    // Update currency display
    updateCurrency() {
        const player = this.game.player;
        if (!player) return;

        const goldEl = document.getElementById('gold-amount');
        const gemsEl = document.getElementById('gems-amount');

        if (goldEl) goldEl.textContent = Utils.formatNumber(player.gold);
        if (gemsEl) gemsEl.textContent = Utils.formatNumber(player.gems);
    }

    // Update potion counts
    updatePotionCounts() {
        const player = this.game.player;
        if (!player) return;

        const healthCount = document.getElementById('health-potion-count');
        const manaCount = document.getElementById('mana-potion-count');

        if (healthCount) healthCount.textContent = player.potions.health;
        if (manaCount) manaCount.textContent = player.potions.mana;
    }

    // Update enemy info
    updateEnemyInfo() {
        const enemy = this.game.combatSystem?.currentEnemy;
        const enemyInfo = document.getElementById('enemy-info');
        const enemyName = document.getElementById('enemy-name');
        const enemyHpFill = document.getElementById('enemy-hp-fill');

        if (enemyInfo) {
            if (enemy) {
                enemyInfo.classList.remove('hidden');
                if (enemyName) enemyName.textContent = `${enemy.name} (Lv.${enemy.level || 1})`;
                if (enemyHpFill) enemyHpFill.style.width = `${(enemy.currentHp / enemy.maxHp) * 100}%`;
            } else {
                enemyInfo.classList.add('hidden');
            }
        }
    }

    // Update quest list
    updateQuestList() {
        const questList = document.getElementById('quest-list');
        if (!questList || !this.game.questSystem) return;

        const quests = this.game.questSystem.getActiveQuests();

        if (quests.length === 0) {
            questList.innerHTML = '<p class="no-quests">No active quests. Get a new quest!</p>';
            return;
        }

        questList.innerHTML = quests.map(quest => `
            <div class="quest-item ${quest.isComplete ? 'completed' : ''}">
                <div class="quest-title">${quest.title}</div>
                <div class="quest-progress">${quest.progress}/${quest.requirement}</div>
                <div class="quest-rewards">
                    ${quest.rewards.gold ? `<span>🪙 ${quest.rewards.gold}</span>` : ''}
                    ${quest.rewards.exp ? `<span>⭐ ${quest.rewards.exp}</span>` : ''}
                    ${quest.rewards.gems ? `<span>💎 ${quest.rewards.gems}</span>` : ''}
                </div>
            </div>
        `).join('');
    }

    // Update inventory
    updateInventory() {
        this.updateEquipmentSlots();
        this.updateInventoryGrid();
    }

    // Update equipment slots
    updateEquipmentSlots() {
        const player = this.game.player;
        if (!player) return;

        const slots = ['weapon', 'helmet', 'armor', 'gloves', 'boots', 'ring', 'amulet'];

        slots.forEach(slot => {
            const slotEl = document.querySelector(`.equip-slot[data-slot="${slot}"]`);
            if (!slotEl) return;

            const item = player.equipment[slot];

            if (item) {
                slotEl.classList.add('has-item', `rarity-${item.rarity}`);
                slotEl.innerHTML = `
                    <span class="item-icon">${item.icon || '📦'}</span>
                    <span class="slot-label">${slot}</span>
                `;

                // Add tooltip events
                slotEl.addEventListener('mouseenter', (e) => {
                    this.showItemTooltip(item, e.clientX, e.clientY);
                });
                slotEl.addEventListener('mouseleave', () => this.hideTooltip());
                slotEl.addEventListener('click', () => {
                    this.game.inventorySystem?.unequipItem(slot);
                    this.updateInventory();
                });
            } else {
                slotEl.className = 'equip-slot';
                slotEl.innerHTML = `<span class="slot-label">${slot}</span>`;
            }
        });
    }

    // Update inventory grid
    updateInventoryGrid() {
        const grid = document.getElementById('inventory-grid');
        const player = this.game.player;
        if (!grid || !player) return;

        grid.innerHTML = '';

        // Create slots for max inventory
        for (let i = 0; i < player.maxInventory; i++) {
            const slot = document.createElement('div');
            slot.className = 'inventory-slot';

            const item = player.inventory[i];
            if (item) {
                slot.classList.add('has-item', `rarity-${item.rarity}`);
                slot.innerHTML = `<span class="item-icon">${item.icon || '📦'}</span>`;

                // Add tooltip events
                slot.addEventListener('mouseenter', (e) => {
                    this.showItemTooltip(item, e.clientX, e.clientY);
                });
                slot.addEventListener('mouseleave', () => this.hideTooltip());
                slot.addEventListener('click', () => {
                    this.game.inventorySystem?.equipItem(item);
                    this.updateInventory();
                });
            }

            grid.appendChild(slot);
        }
    }

    // Update skill tree
    updateSkillTree() {
        const skillTree = document.getElementById('skill-tree');
        const skillPoints = document.getElementById('skill-points');
        const player = this.game.player;

        if (!skillTree || !player) return;

        const classSkills = SkillData.getClassSkills(player.class);
        const allSkills = [
            ...(classSkills.active || []),
            ...(classSkills.passive || [])
        ];

        if (classSkills.ultimate) {
            allSkills.push(classSkills.ultimate);
        }

        skillTree.innerHTML = allSkills.map(skill => {
            const playerSkill = player.skills[skill.id];
            const isUnlocked = playerSkill?.unlocked || false;
            const level = playerSkill?.level || 0;
            const isLearned = level > 0;
            const canLearn = isUnlocked && player.skillPoints > 0;
            const maxLevel = skill.maxLevel || 1;

            return `
                <div class="skill-tree-node ${isLearned ? 'learned' : ''} ${!isUnlocked ? 'locked' : ''}"
                     data-skill="${skill.id}">
                    <span class="skill-tree-icon">${skill.icon}</span>
                    <div class="skill-tree-info">
                        <div class="skill-tree-name">${skill.name}</div>
                        <div class="skill-tree-desc">${skill.description.replace('{value}', skill.valuePerLevel * (level || 1)).replace('{damage}', skill.damage)}</div>
                    </div>
                    <span class="skill-tree-level">${level}/${maxLevel}</span>
                </div>
            `;
        }).join('');

        if (skillPoints) {
            skillPoints.textContent = player.skillPoints;
        }

        // Add click handlers
        skillTree.querySelectorAll('.skill-tree-node').forEach(node => {
            node.addEventListener('click', () => {
                const skillId = node.dataset.skill;
                if (player.learnSkill(skillId)) {
                    this.updateSkillTree();
                    this.game.effects?.showToast('Skill upgraded!', 'success');
                }
            });
        });
    }

    // Update stats display
    updateStatsDisplay() {
        const statsDisplay = document.getElementById('stats-display');
        const player = this.game.player;

        if (!statsDisplay || !player) return;

        const stats = [
            { name: 'Strength', value: player.baseStats.strength },
            { name: 'Vitality', value: player.baseStats.vitality },
            { name: 'Agility', value: player.baseStats.agility },
            { name: 'Intelligence', value: player.baseStats.intelligence },
            { name: '---', value: '' },
            { name: 'Attack Power', value: player.stats.attackPower },
            { name: 'Magic Power', value: player.stats.magicPower },
            { name: 'Defense', value: player.stats.defense },
            { name: 'Critical Chance', value: `${player.stats.critChance.toFixed(1)}%` },
            { name: 'Critical Damage', value: `${player.stats.critDamage.toFixed(0)}%` },
            { name: 'Attack Speed', value: `${player.stats.attackSpeed.toFixed(2)}/s` },
            { name: 'Evasion', value: `${player.stats.evasion.toFixed(1)}%` },
            { name: 'Life Steal', value: `${player.stats.lifeSteal}%` },
            { name: '---', value: '' },
            { name: 'HP Regen', value: `${player.stats.hpRegen.toFixed(1)}/s` },
            { name: 'Mana Regen', value: `${player.stats.manaRegen.toFixed(1)}/s` },
            { name: 'Gold Find', value: `+${player.stats.goldFind}%` }
        ];

        statsDisplay.innerHTML = stats.map(stat => {
            if (stat.name === '---') {
                return '<div class="stat-divider"></div>';
            }
            return `
                <div class="stat-row">
                    <span class="stat-name">${stat.name}</span>
                    <span class="stat-value">${stat.value}</span>
                </div>
            `;
        }).join('');
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { UIManager };
}
