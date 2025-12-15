// ========================================
// ETERNAL GRIND - Canvas Rendering
// ========================================

class CanvasRenderer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = 0;
        this.height = 0;

        // Animation state
        this.playerSprite = { x: 0, y: 0, frame: 0, animating: false };
        this.enemySprite = { x: 0, y: 0, frame: 0, animating: false, scale: 1 };
        this.particles = [];
        this.hitEffects = [];

        // Background
        this.backgroundGradient = null;
        this.backgroundParticles = [];

        // Initialize
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    // Resize canvas
    resize() {
        const container = this.canvas.parentElement;
        this.width = container.clientWidth;
        this.height = container.clientHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;

        // Recalculate positions
        this.playerSprite.x = this.width * 0.25;
        this.playerSprite.y = this.height * 0.6;
        this.enemySprite.x = this.width * 0.75;
        this.enemySprite.y = this.height * 0.5;
    }

    // Set zone background
    setZoneBackground(zone) {
        if (!zone || !zone.background) return;

        const colors = zone.background.gradient;
        this.backgroundGradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        this.backgroundGradient.addColorStop(0, colors[0]);
        this.backgroundGradient.addColorStop(0.5, colors[1]);
        this.backgroundGradient.addColorStop(1, colors[2]);

        // Create background particles
        this.backgroundParticles = [];
        const particleTypes = zone.background.particles || ['✨'];
        for (let i = 0; i < 20; i++) {
            this.backgroundParticles.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                char: Utils.randomElement(particleTypes),
                opacity: Math.random() * 0.5 + 0.3,
                size: Math.random() * 10 + 10
            });
        }
    }

    // Main render function
    render(gameState) {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.width, this.height);

        // Draw background
        this.drawBackground();

        // Draw background particles
        this.drawBackgroundParticles();

        // Draw player
        this.drawPlayer(gameState.player);

        // Draw enemy if exists
        if (gameState.enemy) {
            this.drawEnemy(gameState.enemy);
        }

        // Draw hit effects
        this.drawHitEffects();

        // Draw particles
        this.drawParticles();
    }

    // Draw background
    drawBackground() {
        if (this.backgroundGradient) {
            this.ctx.fillStyle = this.backgroundGradient;
        } else {
            this.ctx.fillStyle = '#1a1a2e';
        }
        this.ctx.fillRect(0, 0, this.width, this.height);

        // Draw ground line
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(0, this.height * 0.75);
        this.ctx.lineTo(this.width, this.height * 0.75);
        this.ctx.stroke();
    }

    // Draw background particles
    drawBackgroundParticles() {
        this.backgroundParticles.forEach(p => {
            // Update position
            p.x += p.vx;
            p.y += p.vy;

            // Wrap around
            if (p.x < 0) p.x = this.width;
            if (p.x > this.width) p.x = 0;
            if (p.y < 0) p.y = this.height;
            if (p.y > this.height) p.y = 0;

            // Draw
            this.ctx.globalAlpha = p.opacity;
            this.ctx.font = `${p.size}px Arial`;
            this.ctx.fillText(p.char, p.x, p.y);
        });
        this.ctx.globalAlpha = 1;
    }

    // Draw player
    drawPlayer(player) {
        if (!player) return;

        const x = this.playerSprite.x;
        const y = this.playerSprite.y;

        // Draw shadow
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        this.ctx.beginPath();
        this.ctx.ellipse(x, y + 50, 40, 15, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Get class icon
        const classIcons = {
            warrior: '🗡️',
            mage: '🧙',
            rogue: '🥷',
            ranger: '🏹',
            paladin: '⚔️',
            necromancer: '💀'
        };
        const icon = classIcons[player.class] || '🧑';

        // Draw character
        this.ctx.font = '60px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';

        // Add idle animation
        const bobOffset = Math.sin(Date.now() / 500) * 3;
        this.ctx.fillText(icon, x, y + bobOffset);

        // Draw weapon if equipped
        if (player.equipment?.weapon) {
            const weaponIcon = player.equipment.weapon.icon || '⚔️';
            this.ctx.font = '35px Arial';
            this.ctx.fillText(weaponIcon, x + 35, y - 10 + bobOffset);
        }

        // Draw HP bar under player
        this.drawEntityBar(x - 40, y + 60, 80, 8, player.hp / player.maxHp, '#e74c3c');

        // Draw player name
        this.ctx.font = '14px Rajdhani';
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillText(player.name, x, y + 85);
    }

    // Draw enemy
    drawEnemy(enemy) {
        if (!enemy) return;

        const x = this.enemySprite.x;
        const y = this.enemySprite.y;
        const scale = this.enemySprite.scale;

        // Draw shadow
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        this.ctx.beginPath();
        this.ctx.ellipse(x, y + 60 * scale, 50 * scale, 20 * scale, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Get enemy icon
        const icon = enemy.icon || '👹';

        // Draw enemy with animation
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.scale(scale, scale);

        // Hurt flash effect
        if (this.enemySprite.hurt) {
            this.ctx.filter = 'brightness(2) saturate(2)';
        }

        // Death animation
        if (this.enemySprite.dying) {
            this.ctx.globalAlpha = this.enemySprite.deathAlpha || 1;
            this.ctx.scale(this.enemySprite.deathScale || 1, this.enemySprite.deathScale || 1);
        }

        // Draw
        const fontSize = enemy.isBoss ? 100 : 70;
        this.ctx.font = `${fontSize}px Arial`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';

        // Idle animation
        const bobOffset = Math.sin(Date.now() / 400) * 2;
        this.ctx.fillText(icon, 0, bobOffset);

        this.ctx.restore();

        // Draw enemy type indicator
        if (enemy.type && enemy.type !== 'normal') {
            const typeColors = {
                elite: '#0070dd',
                champion: '#a335ee',
                boss: '#ff8000'
            };
            this.ctx.font = 'bold 12px Rajdhani';
            this.ctx.fillStyle = typeColors[enemy.type] || '#ffffff';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(enemy.type.toUpperCase(), x, y - 60);
        }

        // Draw name
        this.ctx.font = '16px Cinzel';
        this.ctx.fillStyle = enemy.isBoss ? '#ff8000' : '#ffffff';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(enemy.name, x, y - 45);

        // Draw level
        this.ctx.font = '12px Rajdhani';
        this.ctx.fillStyle = '#9090a0';
        this.ctx.fillText(`Lv.${enemy.level || 1}`, x, y - 30);
    }

    // Draw entity health bar
    drawEntityBar(x, y, width, height, percent, color) {
        // Background
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        this.ctx.fillRect(x, y, width, height);

        // Fill
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x, y, width * Math.max(0, Math.min(1, percent)), height);

        // Border
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(x, y, width, height);
    }

    // Add hit effect
    addHitEffect(isEnemy, type = 'normal') {
        const baseX = isEnemy ? this.enemySprite.x : this.playerSprite.x;
        const baseY = isEnemy ? this.enemySprite.y : this.playerSprite.y;

        // Flash enemy sprite
        if (isEnemy) {
            this.enemySprite.hurt = true;
            setTimeout(() => { this.enemySprite.hurt = false; }, 100);
        }

        // Create particles
        const colors = type === 'critical' ? ['#ff8800', '#ffff00', '#ffffff'] : ['#ff4444', '#ff6666', '#ffffff'];
        const count = type === 'critical' ? 15 : 8;

        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: baseX + Utils.random(-20, 20),
                y: baseY + Utils.random(-20, 20),
                vx: Utils.randomFloat(-5, 5),
                vy: Utils.randomFloat(-8, -2),
                color: Utils.randomElement(colors),
                size: Utils.random(3, 8),
                life: 1
            });
        }

        // Add hit flash
        this.hitEffects.push({
            x: baseX,
            y: baseY,
            size: type === 'critical' ? 80 : 50,
            life: 1
        });
    }

    // Play enemy death animation
    playEnemyDeath(callback) {
        this.enemySprite.dying = true;
        this.enemySprite.deathAlpha = 1;
        this.enemySprite.deathScale = 1;

        // Create death particles
        for (let i = 0; i < 30; i++) {
            this.particles.push({
                x: this.enemySprite.x,
                y: this.enemySprite.y,
                vx: Utils.randomFloat(-10, 10),
                vy: Utils.randomFloat(-10, 10),
                color: Utils.randomElement(['#ff8800', '#ffff00', '#ffffff', '#ffd700']),
                size: Utils.random(5, 12),
                life: 1.5
            });
        }

        const animate = () => {
            this.enemySprite.deathAlpha -= 0.05;
            this.enemySprite.deathScale += 0.02;

            if (this.enemySprite.deathAlpha <= 0) {
                this.enemySprite.dying = false;
                this.enemySprite.deathAlpha = 1;
                this.enemySprite.deathScale = 1;
                if (callback) callback();
            } else {
                requestAnimationFrame(animate);
            }
        };

        animate();
    }

    // Draw particles
    drawParticles() {
        this.particles = this.particles.filter(p => {
            // Update
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.3; // Gravity
            p.life -= 0.03;

            // Draw
            if (p.life > 0) {
                this.ctx.globalAlpha = p.life;
                this.ctx.fillStyle = p.color;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
                this.ctx.fill();
            }

            return p.life > 0;
        });
        this.ctx.globalAlpha = 1;
    }

    // Draw hit effects
    drawHitEffects() {
        this.hitEffects = this.hitEffects.filter(effect => {
            effect.life -= 0.15;

            if (effect.life > 0) {
                const size = effect.size * (1 - effect.life) * 2;
                const gradient = this.ctx.createRadialGradient(
                    effect.x, effect.y, 0,
                    effect.x, effect.y, size
                );
                gradient.addColorStop(0, `rgba(255, 255, 255, ${effect.life})`);
                gradient.addColorStop(0.5, `rgba(255, 200, 100, ${effect.life * 0.5})`);
                gradient.addColorStop(1, 'rgba(255, 100, 50, 0)');

                this.ctx.fillStyle = gradient;
                this.ctx.beginPath();
                this.ctx.arc(effect.x, effect.y, size, 0, Math.PI * 2);
                this.ctx.fill();
            }

            return effect.life > 0;
        });
    }

    // Trigger screen shake
    screenShake(intensity = 5) {
        const container = this.canvas.parentElement;
        container.classList.add('screen-shake');
        setTimeout(() => container.classList.remove('screen-shake'), 300);
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CanvasRenderer };
}
