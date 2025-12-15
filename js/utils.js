// ========================================
// ETERNAL GRIND - Utility Functions
// ========================================

const Utils = {
    // Random number between min and max (inclusive)
    random: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,

    // Random float between min and max
    randomFloat: (min, max) => Math.random() * (max - min) + min,

    // Random element from array
    randomElement: (arr) => arr[Math.floor(Math.random() * arr.length)],

    // Weighted random selection
    weightedRandom: (items, weights) => {
        const totalWeight = weights.reduce((a, b) => a + b, 0);
        let random = Math.random() * totalWeight;
        for (let i = 0; i < items.length; i++) {
            random -= weights[i];
            if (random <= 0) return items[i];
        }
        return items[items.length - 1];
    },

    // Clamp value between min and max
    clamp: (value, min, max) => Math.max(min, Math.min(max, value)),

    // Linear interpolation
    lerp: (start, end, t) => start + (end - start) * t,

    // Format number with commas
    formatNumber: (num) => {
        if (num >= 1e12) return (num / 1e12).toFixed(2) + 'T';
        if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
        if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
        if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K';
        return Math.floor(num).toLocaleString();
    },

    // Format time in seconds to readable string
    formatTime: (seconds) => {
        if (seconds < 60) return `${Math.floor(seconds)}s`;
        if (seconds < 3600) {
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${mins}m ${secs}s`;
        }
        const hours = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        return `${hours}h ${mins}m`;
    },

    // Generate unique ID
    generateId: () => {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    // Deep clone object
    deepClone: (obj) => JSON.parse(JSON.stringify(obj)),

    // Shuffle array
    shuffle: (arr) => {
        const shuffled = [...arr];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    },

    // Calculate percentage
    percent: (value, total) => total === 0 ? 0 : (value / total) * 100,

    // Distance between two points
    distance: (x1, y1, x2, y2) => Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2),

    // Ease functions
    easeOutQuad: (t) => t * (2 - t),
    easeInQuad: (t) => t * t,
    easeInOutQuad: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
    easeOutElastic: (t) => {
        const p = 0.3;
        return Math.pow(2, -10 * t) * Math.sin((t - p / 4) * (2 * Math.PI) / p) + 1;
    },

    // Debounce function
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function
    throttle: (func, limit) => {
        let inThrottle;
        return function executedFunction(...args) {
            if (!inThrottle) {
                func(...args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Color utilities
    hexToRgb: (hex) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    },

    rgbToHex: (r, g, b) => {
        return '#' + [r, g, b].map(x => {
            const hex = x.toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        }).join('');
    },

    // Get rarity color
    getRarityColor: (rarity) => {
        const colors = {
            common: '#9d9d9d',
            uncommon: '#1eff00',
            rare: '#0070dd',
            epic: '#a335ee',
            legendary: '#ff8000',
            mythic: '#e6cc80',
            divine: '#ff55ff'
        };
        return colors[rarity] || colors.common;
    },

    // Get rarity name
    getRarityName: (rarity) => {
        return rarity.charAt(0).toUpperCase() + rarity.slice(1);
    },

    // Calculate stat with bonuses
    calculateStat: (base, bonusFlat = 0, bonusPercent = 0) => {
        return Math.floor((base + bonusFlat) * (1 + bonusPercent / 100));
    },

    // Save to localStorage
    saveToStorage: (key, data) => {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Failed to save:', e);
            return false;
        }
    },

    // Load from localStorage
    loadFromStorage: (key) => {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Failed to load:', e);
            return null;
        }
    },

    // Delete from localStorage
    deleteFromStorage: (key) => {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Failed to delete:', e);
            return false;
        }
    },

    // Create DOM element with attributes
    createElement: (tag, attributes = {}, children = []) => {
        const element = document.createElement(tag);
        Object.entries(attributes).forEach(([key, value]) => {
            if (key === 'className') {
                element.className = value;
            } else if (key === 'innerHTML') {
                element.innerHTML = value;
            } else if (key === 'textContent') {
                element.textContent = value;
            } else if (key.startsWith('on')) {
                element.addEventListener(key.slice(2).toLowerCase(), value);
            } else {
                element.setAttribute(key, value);
            }
        });
        children.forEach(child => {
            if (typeof child === 'string') {
                element.appendChild(document.createTextNode(child));
            } else {
                element.appendChild(child);
            }
        });
        return element;
    }
};

// Constants
const CONSTANTS = {
    // Rarity weights for loot drops
    RARITY_WEIGHTS: {
        common: 50,
        uncommon: 30,
        rare: 15,
        epic: 4,
        legendary: 0.9,
        mythic: 0.09,
        divine: 0.01
    },

    // Stat multipliers per rarity
    RARITY_STAT_MULTIPLIER: {
        common: 1,
        uncommon: 1.3,
        rare: 1.7,
        epic: 2.2,
        legendary: 3,
        mythic: 4,
        divine: 6
    },

    // Experience curve
    EXP_BASE: 100,
    EXP_MULTIPLIER: 1.15,

    // Combat
    CRIT_DAMAGE_MULTIPLIER: 2,
    BASE_CRIT_CHANCE: 5,

    // Regeneration
    HP_REGEN_RATE: 0.01, // 1% per second out of combat
    MANA_REGEN_RATE: 0.02, // 2% per second

    // Timers
    AUTO_SAVE_INTERVAL: 30000, // 30 seconds
    ENEMY_SPAWN_DELAY: 1000, // 1 second after kill

    // Inventory
    MAX_INVENTORY_SIZE: 50,

    // Quest limits
    MAX_ACTIVE_QUESTS: 5
};

// Export for modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Utils, CONSTANTS };
}
