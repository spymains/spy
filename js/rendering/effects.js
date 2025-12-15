// ========================================
// ETERNAL GRIND - Visual Effects
// ========================================

class EffectsManager {
    constructor() {
        this.floatingTextContainer = document.getElementById('floating-text-container');
        this.toastContainer = null;
        this.activeToasts = [];

        this.init();
    }

    // Initialize
    init() {
        // Create toast container if it doesn't exist
        if (!document.querySelector('.toast-container')) {
            this.toastContainer = document.createElement('div');
            this.toastContainer.className = 'toast-container';
            document.body.appendChild(this.toastContainer);
        } else {
            this.toastContainer = document.querySelector('.toast-container');
        }
    }

    // Show floating combat text
    showFloatingText(text, type = 'damage', isPlayerTarget = false) {
        if (!this.floatingTextContainer) return;

        const element = document.createElement('div');
        element.className = `floating-text ${type}`;
        element.textContent = text;

        // Position based on target
        const baseX = isPlayerTarget ? window.innerWidth * 0.25 : window.innerWidth * 0.65;
        const baseY = isPlayerTarget ? window.innerHeight * 0.4 : window.innerHeight * 0.35;

        // Add randomness
        const offsetX = Utils.random(-50, 50);
        const offsetY = Utils.random(-20, 20);

        element.style.left = `${baseX + offsetX}px`;
        element.style.top = `${baseY + offsetY}px`;

        this.floatingTextContainer.appendChild(element);

        // Remove after animation
        setTimeout(() => {
            if (element.parentNode) {
                element.parentNode.removeChild(element);
            }
        }, 1500);
    }

    // Show experience gain
    showExpGain(amount) {
        this.showFloatingText(`+${Utils.formatNumber(amount)} EXP`, 'exp');
    }

    // Show gold gain
    showGoldGain(amount) {
        this.showFloatingText(`+${Utils.formatNumber(amount)} Gold`, 'gold');
    }

    // Show toast notification
    showToast(message, type = 'info', duration = 3000) {
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${icons[type] || icons.info}</span>
            <span class="toast-message">${message}</span>
            <button class="toast-close">×</button>
        `;

        // Close button handler
        toast.querySelector('.toast-close').addEventListener('click', () => {
            this.removeToast(toast);
        });

        this.toastContainer.appendChild(toast);
        this.activeToasts.push(toast);

        // Auto remove
        setTimeout(() => {
            this.removeToast(toast);
        }, duration);

        return toast;
    }

    // Remove toast
    removeToast(toast) {
        toast.style.animation = 'toastSlideIn 0.3s ease reverse';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
            this.activeToasts = this.activeToasts.filter(t => t !== toast);
        }, 300);
    }

    // Show level up effect
    showLevelUp(level) {
        const popup = document.getElementById('levelup-popup');
        const newLevel = document.getElementById('new-level');

        if (!popup || !newLevel) return;

        newLevel.textContent = `Level ${level}`;
        popup.classList.remove('hidden');

        // Auto hide after 3 seconds
        setTimeout(() => {
            popup.classList.add('hidden');
        }, 3000);
    }

    // Show loot popup
    showLootPopup(loot, callback) {
        const popup = document.getElementById('loot-popup');
        const itemsContainer = document.getElementById('loot-items');
        const closeBtn = document.getElementById('close-loot');

        if (!popup || !itemsContainer) return;

        // Clear previous items
        itemsContainer.innerHTML = '';

        // Add loot items
        loot.forEach(item => {
            const itemEl = document.createElement('div');
            itemEl.className = `loot-item rarity-${item.rarity || 'common'}`;

            if (item.type === 'currency') {
                itemEl.classList.add(`loot-${item.currencyType}`);
                itemEl.innerHTML = `
                    <span class="loot-item-icon">${item.icon}</span>
                    <span class="loot-item-count">${Utils.formatNumber(item.amount)}</span>
                `;
            } else {
                itemEl.innerHTML = `
                    <span class="loot-item-icon">${item.icon || '📦'}</span>
                `;
            }

            itemsContainer.appendChild(itemEl);
        });

        popup.classList.remove('hidden');

        // Close handler
        const closeHandler = () => {
            popup.classList.add('hidden');
            closeBtn.removeEventListener('click', closeHandler);
            if (callback) callback();
        };

        closeBtn.addEventListener('click', closeHandler);
    }

    // Screen shake
    screenShake(intensity = 'normal') {
        const container = document.getElementById('game-container');
        if (!container) return;

        const className = intensity === 'heavy' ? 'screen-shake-heavy' : 'screen-shake';
        container.classList.add(className);

        setTimeout(() => {
            container.classList.remove(className);
        }, intensity === 'heavy' ? 500 : 300);
    }

    // Flash effect on element
    flashElement(element, type = 'red') {
        if (!element) return;

        const className = `flash-${type}`;
        element.classList.add(className);

        setTimeout(() => {
            element.classList.remove(className);
        }, 200);
    }

    // Add glow effect to element
    addGlow(element, rarity) {
        if (!element) return;

        const glowClasses = {
            legendary: 'glow-legendary',
            mythic: 'glow-mythic',
            divine: 'glow-divine'
        };

        const className = glowClasses[rarity];
        if (className) {
            element.classList.add(className);
        }
    }

    // Create spell effect at position
    createSpellEffect(x, y, type = 'fire') {
        const effect = document.createElement('div');
        effect.className = `spell-effect spell-${type}`;
        effect.style.left = `${x - 50}px`;
        effect.style.top = `${y - 50}px`;

        document.body.appendChild(effect);

        setTimeout(() => {
            if (effect.parentNode) {
                effect.parentNode.removeChild(effect);
            }
        }, 600);
    }

    // Show combo counter
    showCombo(count) {
        let counter = document.querySelector('.combo-counter');

        if (!counter) {
            counter = document.createElement('div');
            counter.className = 'combo-counter';
            document.body.appendChild(counter);
        }

        counter.textContent = `${count}x COMBO`;
        counter.classList.remove('fade-out');

        // Reset animation
        counter.style.animation = 'none';
        counter.offsetHeight; // Trigger reflow
        counter.style.animation = null;
    }

    // Hide combo counter
    hideCombo() {
        const counter = document.querySelector('.combo-counter');
        if (counter) {
            counter.classList.add('fade-out');
            setTimeout(() => {
                if (counter.parentNode) {
                    counter.parentNode.removeChild(counter);
                }
            }, 500);
        }
    }

    // Show auto battle indicator
    showAutoBattle(enabled) {
        let indicator = document.querySelector('.auto-battle-indicator');

        if (enabled) {
            if (!indicator) {
                indicator = document.createElement('div');
                indicator.className = 'auto-battle-indicator';
                indicator.innerHTML = `
                    <div class="spinner"></div>
                    <span>Auto Battle</span>
                `;
                document.body.appendChild(indicator);
            }
        } else {
            if (indicator && indicator.parentNode) {
                indicator.parentNode.removeChild(indicator);
            }
        }
    }

    // Zone transition effect
    zoneTransition(zoneName, callback) {
        const transition = document.createElement('div');
        transition.className = 'zone-transition';
        transition.innerHTML = `<div class="zone-transition-text">${zoneName}</div>`;

        document.body.appendChild(transition);

        setTimeout(() => {
            if (callback) callback();
        }, 500);

        setTimeout(() => {
            if (transition.parentNode) {
                transition.parentNode.removeChild(transition);
            }
        }, 1000);
    }

    // Skill cooldown visual update
    updateSkillCooldown(slot, remainingTime, totalTime) {
        const skillSlot = document.querySelector(`.skill-slot[data-slot="${slot}"]`);
        if (!skillSlot) return;

        const cooldownEl = skillSlot.querySelector('.skill-cooldown');
        if (!cooldownEl) return;

        if (remainingTime > 0) {
            const percent = (remainingTime / totalTime) * 100;
            cooldownEl.classList.add('active');
            cooldownEl.style.background = `conic-gradient(rgba(0,0,0,0.8) ${percent}%, transparent ${percent}%)`;
            cooldownEl.textContent = Math.ceil(remainingTime / 1000);
        } else {
            cooldownEl.classList.remove('active');
            cooldownEl.style.background = '';
            cooldownEl.textContent = '';
        }
    }

    // Item equip effect
    playEquipEffect(slot) {
        const equipSlot = document.querySelector(`.equip-slot[data-slot="${slot}"]`);
        if (equipSlot) {
            equipSlot.classList.add('item-equip');
            setTimeout(() => equipSlot.classList.remove('item-equip'), 400);
        }
    }

    // Quest complete effect
    playQuestComplete(questElement) {
        if (questElement) {
            questElement.classList.add('quest-complete');
            setTimeout(() => questElement.classList.remove('quest-complete'), 500);
        }
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { EffectsManager };
}
