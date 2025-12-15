// ========================================
// ETERNAL GRIND - Main Entry Point
// ========================================

// Global game instance
let game = null;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('=================================');
    console.log('   ETERNAL GRIND - Loading...   ');
    console.log('=================================');

    // Create game instance
    game = new Game();

    // Initialize game
    game.init();

    // Make game accessible globally for debugging
    window.Game = game;

    console.log('=================================');
    console.log('   ETERNAL GRIND - Ready!       ');
    console.log('=================================');
    console.log('');
    console.log('Tips:');
    console.log('- Press SPACE to toggle auto-battle');
    console.log('- Press 1-5 to use skills');
    console.log('- Press R for ultimate ability');
    console.log('- Press Q/E for potions');
    console.log('');
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (game) {
        if (document.hidden) {
            // Page is hidden, pause rendering but keep game running
            console.log('Game backgrounded');
        } else {
            // Page is visible again
            console.log('Game resumed');
        }
    }
});

// Handle before unload (save game)
window.addEventListener('beforeunload', (e) => {
    if (game && game.player) {
        game.saveGame();
    }
});

// Cheat codes for testing (remove in production)
window.cheat = {
    levelUp: (times = 1) => {
        if (!game?.player) return;
        for (let i = 0; i < times; i++) {
            game.player.gainExp(game.player.expToLevel);
        }
        console.log(`Leveled up ${times} times! Now level ${game.player.level}`);
    },

    addGold: (amount = 10000) => {
        if (!game?.player) return;
        game.player.addGold(amount);
        game.ui?.updateCurrency();
        console.log(`Added ${amount} gold!`);
    },

    addGems: (amount = 100) => {
        if (!game?.player) return;
        game.player.addGems(amount);
        game.ui?.updateCurrency();
        console.log(`Added ${amount} gems!`);
    },

    spawnLegendary: () => {
        if (!game?.player) return;
        const item = ItemGenerator.generateItem(
            Math.ceil(game.player.level / 10),
            'legendary'
        );
        game.inventorySystem?.addItem(item);
        game.ui?.updateInventory();
        console.log('Spawned legendary item:', item.name);
    },

    spawnMythic: () => {
        if (!game?.player) return;
        const item = ItemGenerator.generateItem(
            Math.ceil(game.player.level / 10),
            'mythic'
        );
        game.inventorySystem?.addItem(item);
        game.ui?.updateInventory();
        console.log('Spawned mythic item:', item.name);
    },

    spawnDivine: () => {
        if (!game?.player) return;
        const item = ItemGenerator.generateItem(
            Math.ceil(game.player.level / 10),
            'divine'
        );
        game.inventorySystem?.addItem(item);
        game.ui?.updateInventory();
        console.log('Spawned divine item:', item.name);
    },

    heal: () => {
        if (!game?.player) return;
        game.player.hp = game.player.maxHp;
        game.player.mana = game.player.maxMana;
        game.ui?.updatePlayerBars();
        console.log('Fully healed!');
    },

    killEnemy: () => {
        if (!game?.combatSystem?.currentEnemy) return;
        game.combatSystem.currentEnemy.currentHp = 0;
        game.combatSystem.endCombat(true);
        console.log('Enemy killed!');
    },

    teleport: (zoneId) => {
        if (!game?.player) return;
        const zone = ZoneData.getZone(zoneId);
        if (zone) {
            game.player.currentZone = zoneId;
            game.renderer?.setZoneBackground(zone);
            console.log(`Teleported to ${zone.name}!`);
        } else {
            console.log('Available zones:', Object.keys(ZoneData.ZONES).join(', '));
        }
    },

    stats: () => {
        if (!game?.player) return;
        console.log('Player Stats:', game.player.stats);
        console.log('Statistics:', game.player.statistics);
    },

    clearSave: () => {
        Utils.deleteFromStorage('eternalgrind_save');
        console.log('Save data cleared! Refresh to start fresh.');
    }
};

console.log('');
console.log('Debug commands available via window.cheat:');
console.log('- cheat.levelUp(times)');
console.log('- cheat.addGold(amount)');
console.log('- cheat.addGems(amount)');
console.log('- cheat.spawnLegendary()');
console.log('- cheat.spawnMythic()');
console.log('- cheat.spawnDivine()');
console.log('- cheat.heal()');
console.log('- cheat.killEnemy()');
console.log('- cheat.teleport(zoneId)');
console.log('- cheat.stats()');
console.log('- cheat.clearSave()');
console.log('');
