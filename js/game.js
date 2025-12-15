// ========================================
// ETERNAL GRIND - Main Game Class
// ========================================

class Game {
    constructor() {
        // Core systems
        this.player = null;
        this.combatSystem = null;
        this.inventorySystem = null;
        this.questSystem = null;
        this.lootSystem = null;

        // Rendering
        this.renderer = null;
        this.effects = null;

        // UI
        this.ui = null;
        this.modals = null;

        // Event system
        this.events = new EventEmitter();

        // Game state
        this.isRunning = false;
        this.isPaused = false;
        this.lastUpdate = 0;
        this.lastSave = 0;

        // Timers
        this.enemySpawnTimer = 0;
    }

    // Initialize game
    init() {
        console.log('Initializing Eternal Grind...');

        // Initialize rendering
        this.renderer = new CanvasRenderer('game-canvas');
        this.effects = new EffectsManager();

        // Initialize UI
        this.ui = new UIManager(this);
        this.modals = new ModalManager(this);

        // Setup event listeners
        this.setupEventListeners();

        console.log('Game initialized!');
    }

    // Setup event listeners
    setupEventListeners() {
        // Combat events
        this.events.on('combatStart', (data) => {
            this.ui?.updateEnemyInfo();
        });

        this.events.on('combatEnd', (data) => {
            this.ui?.updateEnemyInfo();
            if (data.victory && data.enemy) {
                this.renderer?.playEnemyDeath(() => {
                    this.scheduleEnemySpawn();
                });

                // Show floating text for rewards
                this.effects?.showExpGain(data.enemy.exp);
                this.effects?.showGoldGain(data.enemy.gold);
            }
        });

        this.events.on('damageDealt', (data) => {
            this.renderer?.addHitEffect(true, data.isCrit ? 'critical' : 'normal');
            if (data.isCrit) {
                this.renderer?.screenShake(5);
            }
            if (data.combo > 1) {
                this.effects?.showCombo(data.combo);
            }
            this.ui?.updateEnemyInfo();
        });

        this.events.on('damageTaken', (data) => {
            this.renderer?.addHitEffect(false, 'normal');
            this.effects?.flashElement(document.getElementById('hp-fill'), 'red');
            this.ui?.updatePlayerBars();
        });

        this.events.on('playerLevelUp', (data) => {
            this.effects?.showLevelUp(data.level);
            this.effects?.showToast(`Level Up! You are now level ${data.level}!`, 'success');
            this.ui?.updateAll();
        });

        this.events.on('skillUsed', (data) => {
            const skill = data.skill;
            if (skill.damageType) {
                this.effects?.createSpellEffect(
                    window.innerWidth * 0.65,
                    window.innerHeight * 0.35,
                    skill.damageType
                );
            }
        });

        this.events.on('autoBattleToggle', (data) => {
            this.effects?.showAutoBattle(data.enabled);
            this.effects?.showToast(
                data.enabled ? 'Auto Battle Enabled' : 'Auto Battle Disabled',
                'info'
            );
        });

        this.events.on('comboReset', () => {
            this.effects?.hideCombo();
        });

        this.events.on('questCompleted', (data) => {
            this.effects?.showToast(`Quest Complete: ${data.quest.title}`, 'success');
            this.ui?.updateQuestList();
        });

        this.events.on('questAccepted', (data) => {
            this.effects?.showToast(`New Quest: ${data.quest.title}`, 'info');
            this.ui?.updateQuestList();
        });

        this.events.on('itemEquipped', (data) => {
            this.effects?.playEquipEffect(data.item.type);
            this.ui?.updateInventory();
            this.ui?.updatePlayerBars();
        });

        this.events.on('enemyDefeated', (data) => {
            // Collect loot
            if (data.loot && data.loot.length > 0) {
                const collected = this.lootSystem?.collectLoot();
                if (collected && collected.length > 0) {
                    // Auto-show loot popup for rare+ items
                    const rareItems = collected.filter(i =>
                        ['epic', 'legendary', 'mythic', 'divine'].includes(i.rarity)
                    );
                    if (rareItems.length > 0) {
                        this.effects?.showLootPopup(rareItems);
                    }
                }
            }
            this.ui?.updateAll();
        });

        this.events.on('zoneChanged', (data) => {
            this.effects?.showToast(`Entered ${data.zone.name}`, 'info');
        });
    }

    // Start new game
    startNewGame(name, playerClass) {
        console.log(`Starting new game as ${name} the ${playerClass}`);

        // Create player
        this.player = new Player();
        this.player.initialize(name, playerClass);

        // Initialize systems with player
        this.combatSystem = new CombatSystem(this);
        this.combatSystem.init(this.player);

        this.inventorySystem = new InventorySystem(this);
        this.inventorySystem.init(this.player);

        this.questSystem = new QuestSystem(this);
        this.questSystem.init(this.player);

        this.lootSystem = new LootSystem(this);
        this.lootSystem.init(this.player);

        // Give starting equipment
        this.giveStartingGear();

        // Set starting zone background
        const startZone = ZoneData.getZone(this.player.currentZone);
        if (startZone) {
            this.renderer?.setZoneBackground(startZone);
        }

        // Start game loop
        this.start();

        // Spawn first enemy
        this.scheduleEnemySpawn(500);

        // Auto-save
        this.saveGame();
    }

    // Give starting gear based on class
    giveStartingGear() {
        const classWeapons = {
            warrior: 'sword',
            mage: 'staff',
            rogue: 'dagger',
            ranger: 'bow',
            paladin: 'sword',
            necromancer: 'staff'
        };

        const weaponType = classWeapons[this.player.class] || 'sword';
        const startWeapon = ItemGenerator.generateItemOfType('weapon', 1, 'common');
        startWeapon.weaponType = weaponType;
        startWeapon.icon = ItemData.WEAPON_TYPES[weaponType]?.icon || '⚔️';

        this.player.equipItem(startWeapon);

        // Starting armor
        const startArmor = ItemGenerator.generateItemOfType('armor', 1, 'common');
        this.player.equipItem(startArmor);
    }

    // Load saved game
    loadGame() {
        const saveData = Utils.loadFromStorage('eternalgrind_save');
        if (!saveData) {
            console.log('No save data found');
            return false;
        }

        console.log('Loading saved game...');

        // Create player and load data
        this.player = new Player();
        this.player.loadSaveData(saveData.player);

        // Initialize systems
        this.combatSystem = new CombatSystem(this);
        this.combatSystem.init(this.player);

        this.inventorySystem = new InventorySystem(this);
        this.inventorySystem.init(this.player);

        this.questSystem = new QuestSystem(this);
        this.questSystem.init(this.player);
        if (saveData.quests) {
            this.questSystem.loadSaveData(saveData.quests);
        }

        this.lootSystem = new LootSystem(this);
        this.lootSystem.init(this.player);
        if (saveData.loot) {
            this.lootSystem.loadSaveData(saveData.loot);
        }

        // Set zone background
        const zone = ZoneData.getZone(this.player.currentZone);
        if (zone) {
            this.renderer?.setZoneBackground(zone);
        }

        // Start game
        this.start();
        this.scheduleEnemySpawn(500);

        console.log('Game loaded!');
        return true;
    }

    // Save game
    saveGame() {
        if (!this.player) return false;

        const saveData = {
            player: this.player.getSaveData(),
            quests: this.questSystem?.getSaveData(),
            loot: this.lootSystem?.getSaveData(),
            savedAt: Date.now()
        };

        const success = Utils.saveToStorage('eternalgrind_save', saveData);
        if (success) {
            this.lastSave = Date.now();
            console.log('Game saved!');
        }
        return success;
    }

    // Start game loop
    start() {
        if (this.isRunning) return;

        this.isRunning = true;
        this.lastUpdate = performance.now();
        requestAnimationFrame((time) => this.gameLoop(time));

        console.log('Game loop started');
    }

    // Stop game loop
    stop() {
        this.isRunning = false;
        console.log('Game loop stopped');
    }

    // Main game loop
    gameLoop(currentTime) {
        if (!this.isRunning) return;

        const deltaTime = (currentTime - this.lastUpdate) / 1000;
        this.lastUpdate = currentTime;

        if (!this.isPaused) {
            this.update(deltaTime);
            this.render();
        }

        // Auto-save
        if (Date.now() - this.lastSave > CONSTANTS.AUTO_SAVE_INTERVAL) {
            this.saveGame();
        }

        requestAnimationFrame((time) => this.gameLoop(time));
    }

    // Update game state
    update(deltaTime) {
        if (!this.player) return;

        // Update player
        this.player.updateBuffs();
        this.player.regenerate(deltaTime);

        // Update combat
        this.combatSystem?.update(deltaTime);

        // Update enemy spawn timer
        if (this.enemySpawnTimer > 0) {
            this.enemySpawnTimer -= deltaTime * 1000;
            if (this.enemySpawnTimer <= 0 && !this.combatSystem?.isFighting) {
                this.combatSystem?.spawnNextEnemy();
            }
        }

        // Update UI periodically
        this.ui?.updatePlayerBars();

        // Update statistics
        this.player.statistics.playTime += deltaTime;
    }

    // Render game
    render() {
        if (!this.renderer) return;

        const gameState = {
            player: this.player,
            enemy: this.combatSystem?.currentEnemy
        };

        this.renderer.render(gameState);
    }

    // Schedule enemy spawn
    scheduleEnemySpawn(delay = CONSTANTS.ENEMY_SPAWN_DELAY) {
        this.enemySpawnTimer = delay;
    }
}

// Simple Event Emitter
class EventEmitter {
    constructor() {
        this.events = {};
    }

    on(event, callback) {
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(callback);
    }

    off(event, callback) {
        if (!this.events[event]) return;
        this.events[event] = this.events[event].filter(cb => cb !== callback);
    }

    emit(event, data) {
        if (!this.events[event]) return;
        this.events[event].forEach(callback => {
            try {
                callback(data);
            } catch (e) {
                console.error(`Error in event ${event}:`, e);
            }
        });
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Game, EventEmitter };
}
