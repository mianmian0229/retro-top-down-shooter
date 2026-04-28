// Retro Top-Down Shooter Game

class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;

        // Game state
        this.currentScreen = 'mainMenu';
        this.gameRunning = false;
        this.paused = false;

        // Game objects
        this.player = null;
        this.bullets = [];
        this.enemies = [];
        this.particles = [];

        // Game data
        this.score = 0;
        this.level = 1;
        this.wave = 1;
        this.enemiesKilled = 0;
        this.gameTime = 0;

        // Input handling
        this.keys = {};
        this.mouse = { x: 0, y: 0, pressed: false };

        // Level management
        this.enemiesToSpawn = 0;
        this.enemiesSpawned = 0;
        this.waveInProgress = false;

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadHighScores();
        this.showScreen('mainMenu');
    }

    setupEventListeners() {
        // Keyboard events
        document.addEventListener('keydown', (e) => {
            this.keys[e.key.toLowerCase()] = true;

            // Handle menu navigation
            if (e.key === 'Enter' && this.currentScreen === 'mainMenu') {
                this.startGame();
            }

            // Pause game
            if (e.key.toLowerCase() === 'p' || e.key === 'Escape') {
                if (this.currentScreen === 'gameScreen') {
                    this.togglePause();
                }
            }

            // Restart on game over
            if (e.key.toLowerCase() === 'r' && this.currentScreen === 'gameOverScreen') {
                this.startGame();
            }
        });

        document.addEventListener('keyup', (e) => {
            this.keys[e.key.toLowerCase()] = false;
        });

        // Mouse events
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.x = e.clientX - rect.left;
            this.mouse.y = e.clientY - rect.top;
        });

        this.canvas.addEventListener('mousedown', (e) => {
            if (e.button === 0) { // Left click
                this.mouse.pressed = true;
            }
        });

        this.canvas.addEventListener('mouseup', (e) => {
            if (e.button === 0) { // Left click
                this.mouse.pressed = false;
            }
        });

        // Menu button events
        document.getElementById('startBtn').addEventListener('click', () => this.startGame());
        document.getElementById('highScoresBtn').addEventListener('click', () => this.showScreen('highScoresScreen'));
        document.getElementById('controlsBtn').addEventListener('click', () => this.showScreen('controlsScreen'));
        document.getElementById('backBtn').addEventListener('click', () => this.showScreen('mainMenu'));
        document.getElementById('controlsBackBtn').addEventListener('click', () => this.showScreen('mainMenu'));
        document.getElementById('resumeBtn').addEventListener('click', () => this.togglePause());
        document.getElementById('restartBtn').addEventListener('click', () => {
            this.showScreen('mainMenu');
            this.startGame();
        });
        document.getElementById('mainMenuBtn').addEventListener('click', () => {
            this.showScreen('mainMenu');
            this.gameRunning = false;
        });
        document.getElementById('playAgainBtn').addEventListener('click', () => this.startGame());
        document.getElementById('gameOverMainMenuBtn').addEventListener('click', () => {
            this.showScreen('mainMenu');
            this.gameRunning = false;
        });
    }

    showScreen(screenName) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Show requested screen
        document.getElementById(screenName).classList.add('active');
        this.currentScreen = screenName;
    }

    startGame() {
        // Reset game state
        this.score = 0;
        this.level = 1;
        this.wave = 1;
        this.enemiesKilled = 0;
        this.gameTime = 0;
        this.bullets = [];
        this.enemies = [];
        this.particles = [];

        // Create player
        this.player = new Player(this.width / 2, this.height / 2);

        // Start game loop
        this.gameRunning = true;
        this.paused = false;
        this.showScreen('gameScreen');
        this.updateUI();
        this.startWave();
        this.gameLoop();
    }

    startWave() {
        this.waveInProgress = true;
        this.enemiesSpawned = 0;
        this.enemiesToSpawn = 5 + (this.level - 1) * 2 + (this.wave - 1);
    }

    spawnEnemy() {
        if (this.enemiesSpawned >= this.enemiesToSpawn) return;

        // Spawn enemy at random edge of screen
        let x, y;
        const side = Math.floor(Math.random() * 4);

        switch(side) {
            case 0: // Top
                x = Math.random() * this.width;
                y = -20;
                break;
            case 1: // Right
                x = this.width + 20;
                y = Math.random() * this.height;
                break;
            case 2: // Bottom
                x = Math.random() * this.width;
                y = this.height + 20;
                break;
            case 3: // Left
                x = -20;
                y = Math.random() * this.height;
                break;
        }

        // Determine enemy type based on level
        let enemyType = 'basic';
        const rand = Math.random();

        if (this.level >= 3 && rand < 0.3) {
            enemyType = 'fast';
        } else if (this.level >= 5 && rand < 0.2) {
            enemyType = 'tank';
        }

        this.enemies.push(new Enemy(x, y, enemyType));
        this.enemiesSpawned++;
    }

    gameLoop() {
        if (!this.gameRunning) return;

        if (!this.paused) {
            this.update();
            this.render();
        }

        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        this.gameTime++;

        // Spawn enemies
        if (this.waveInProgress && this.enemiesSpawned < this.enemiesToSpawn) {
            if (this.gameTime % 60 === 0) { // Spawn every second
                this.spawnEnemy();
            }
        }

        // Update player
        if (this.player) {
            this.player.update(this.keys, this.width, this.height);

            // Player shooting
            if (this.mouse.pressed && this.player.canShoot()) {
                const angle = Math.atan2(
                    this.mouse.y - this.player.y,
                    this.mouse.x - this.player.x
                );
                this.bullets.push(new Bullet(
                    this.player.x,
                    this.player.y,
                    angle,
                    'player'
                ));
                this.player.shoot();
            }
        }

        // Update bullets
        this.bullets = this.bullets.filter(bullet => {
            bullet.update();
            return !bullet.shouldRemove;
        });

        // Update enemies
        this.enemies = this.enemies.filter(enemy => {
            if (this.player) {
                enemy.update(this.player.x, this.player.y, this.width, this.height);
            }
            return !enemy.shouldRemove;
        });

        // Update particles
        this.particles = this.particles.filter(particle => {
            particle.update();
            return !particle.shouldRemove;
        });

        // Check collisions
        this.checkCollisions();

        // Check wave completion
        if (this.waveInProgress && this.enemies.length === 0 && this.enemiesSpawned >= this.enemiesToSpawn) {
            this.completeWave();
        }

        // Update UI
        this.updateUI();
    }

    checkCollisions() {
        // Bullet vs Enemy collisions
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            const bullet = this.bullets[i];
            if (bullet.owner !== 'player') continue;

            for (let j = this.enemies.length - 1; j >= 0; j--) {
                const enemy = this.enemies[j];

                if (this.circleCollision(bullet.x, bullet.y, bullet.radius, enemy.x, enemy.y, enemy.radius)) {
                    // Damage enemy
                    enemy.takeDamage(bullet.damage);

                    // Remove bullet
                    bullet.shouldRemove = true;

                    // Create hit particles
                    this.createParticles(enemy.x, enemy.y, '#ff6b6b', 5);

                    // Check if enemy died
                    if (enemy.health <= 0) {
                        this.score += enemy.scoreValue;
                        this.enemiesKilled++;
                        enemy.shouldRemove = true;

                        // Create death particles
                        this.createParticles(enemy.x, enemy.y, '#ff0000', 10);
                    }

                    break;
                }
            }
        }

        // Player vs Enemy collisions
        if (this.player) {
            for (let i = this.enemies.length - 1; i >= 0; i--) {
                const enemy = this.enemies[i];

                if (this.circleCollision(this.player.x, this.player.y, this.player.radius, enemy.x, enemy.y, enemy.radius)) {
                    // Damage player
                    this.player.takeDamage(enemy.damage);

                    // Damage enemy too (collision damage)
                    enemy.takeDamage(50);

                    // Create collision particles
                    this.createParticles(this.player.x, this.player.y, '#ffff00', 8);

                    // Check if player died
                    if (this.player.health <= 0) {
                        this.gameOver();
                        return;
                    }

                    // Check if enemy died
                    if (enemy.health <= 0) {
                        this.score += enemy.scoreValue;
                        this.enemiesKilled++;
                        enemy.shouldRemove = true;
                        this.createParticles(enemy.x, enemy.y, '#ff0000', 10);
                    }
                }
            }
        }

        // Enemy bullet vs Player collisions
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            const bullet = this.bullets[i];
            if (bullet.owner !== 'enemy') continue;

            if (this.player && this.circleCollision(bullet.x, bullet.y, bullet.radius, this.player.x, this.player.y, this.player.radius)) {
                this.player.takeDamage(bullet.damage);
                bullet.shouldRemove = true;

                // Create hit particles
                this.createParticles(this.player.x, this.player.y, '#ffff00', 5);

                // Check if player died
                if (this.player.health <= 0) {
                    this.gameOver();
                    return;
                }
            }
        }
    }

    circleCollision(x1, y1, r1, x2, y2, r2) {
        const dx = x1 - x2;
        const dy = y1 - y2;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < r1 + r2;
    }

    createParticles(x, y, color, count) {
        for (let i = 0; i < count; i++) {
            this.particles.push(new Particle(
                x + (Math.random() - 0.5) * 20,
                y + (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 10,
                (Math.random() - 0.5) * 10,
                color,
                Math.random() * 30 + 20
            ));
        }
    }

    completeWave() {
        this.waveInProgress = false;
        this.wave++;

        // Bonus points for completing wave
        this.score += 100 * this.level;

        // Check if level is complete (3 waves per level)
        if (this.wave > 3) {
            this.completeLevel();
        } else {
            // Start next wave after a short delay
            setTimeout(() => {
                this.startWave();
            }, 2000);
        }
    }

    completeLevel() {
        this.level++;
        this.wave = 1;

        // Bonus points for completing level
        this.score += 500 * this.level;

        // Heal player partially
        if (this.player) {
            this.player.health = Math.min(this.player.maxHealth, this.player.health + 25);
        }

        // Start next level after a short delay
        setTimeout(() => {
            this.startWave();
        }, 3000);
    }

    gameOver() {
        this.gameRunning = false;

        // Save high score
        this.saveHighScore(this.score);

        // Update game over screen
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('finalLevel').textContent = this.level;
        document.getElementById('enemiesKilled').textContent = this.enemiesKilled;

        this.showScreen('gameOverScreen');
    }

    togglePause() {
        this.paused = !this.paused;
        this.showScreen(this.paused ? 'pauseMenu' : 'gameScreen');
    }

    updateUI() {
        if (this.player) {
            // Update health bar
            const healthPercent = (this.player.health / this.player.maxHealth) * 100;
            document.getElementById('healthFill').style.width = `${healthPercent}%`;
        }

        // Update score, level, wave
        document.getElementById('scoreValue').textContent = this.score;
        document.getElementById('levelValue').textContent = this.level;
        document.getElementById('waveValue').textContent = this.wave;
    }

    loadHighScores() {
        const scores = localStorage.getItem('shooterHighScores');
        this.highScores = scores ? JSON.parse(scores) : [];
        this.updateHighScoresDisplay();
    }

    saveHighScore(score) {
        this.highScores.push({
            score: score,
            level: this.level,
            enemiesKilled: this.enemiesKilled,
            date: new Date().toLocaleDateString()
        });

        // Sort by score (highest first) and keep top 10
        this.highScores.sort((a, b) => b.score - a.score);
        this.highScores = this.highScores.slice(0, 10);

        localStorage.setItem('shooterHighScores', JSON.stringify(this.highScores));
        this.updateHighScoresDisplay();
    }

    updateHighScoresDisplay() {
        const listElement = document.getElementById('highScoresList');
        listElement.innerHTML = '';

        this.highScores.forEach((score, index) => {
            const item = document.createElement('div');
            item.className = 'high-score-item';
            item.innerHTML = `
                <span class="high-score-rank">#${index + 1}</span>
                <span class="high-score-value">${score.score}</span>
                <span class="high-score-level">Lvl ${score.level}</span>
            `;
            listElement.appendChild(item);
        });
    }

    render() {
        // Clear canvas
        this.ctx.fillStyle = '#001100';
        this.ctx.fillRect(0, 0, this.width, this.height);

        // Draw grid background
        this.drawGrid();

        // Draw game objects
        this.particles.forEach(particle => particle.render(this.ctx));
        this.bullets.forEach(bullet => bullet.render(this.ctx));
        this.enemies.forEach(enemy => enemy.render(this.ctx));
        if (this.player) this.player.render(this.ctx, this.mouse.x, this.mouse.y);
    }

    drawGrid() {
        this.ctx.strokeStyle = '#003300';
        this.ctx.lineWidth = 1;

        // Vertical lines
        for (let x = 0; x <= this.width; x += 40) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.height);
            this.ctx.stroke();
        }

        // Horizontal lines
        for (let y = 0; y <= this.height; y += 40) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.width, y);
            this.ctx.stroke();
        }
    }
}

class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.radius = 15;
        this.speed = 5;
        this.health = 100;
        this.maxHealth = 100;
        this.shootCooldown = 0;
        this.shootDelay = 10; // Frames between shots
    }

    update(keys, width, height) {
        // Movement
        let dx = 0, dy = 0;

        if (keys['w'] || keys['arrowup']) dy -= 1;
        if (keys['s'] || keys['arrowdown']) dy += 1;
        if (keys['a'] || keys['arrowleft']) dx -= 1;
        if (keys['d'] || keys['arrowright']) dx += 1;

        // Normalize diagonal movement
        if (dx !== 0 && dy !== 0) {
            dx *= 0.707; // 1/sqrt(2)
            dy *= 0.707;
        }

        // Apply movement
        this.x += dx * this.speed;
        this.y += dy * this.speed;

        // Keep player in bounds
        this.x = Math.max(this.radius, Math.min(width - this.radius, this.x));
        this.y = Math.max(this.radius, Math.min(height - this.radius, this.y));

        // Update shoot cooldown
        if (this.shootCooldown > 0) {
            this.shootCooldown--;
        }
    }

    canShoot() {
        return this.shootCooldown <= 0;
    }

    shoot() {
        this.shootCooldown = this.shootDelay;
    }

    takeDamage(damage) {
        this.health -= damage;
        this.health = Math.max(0, this.health);
    }

    render(ctx, mouseX, mouseY) {
        // Calculate angle to mouse
        const angle = Math.atan2(mouseY - this.y, mouseX - this.x);

        // Draw player body
        ctx.fillStyle = '#00ff00';
        ctx.strokeStyle = '#00aa00';
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Draw direction indicator (gun)
        ctx.strokeStyle = '#ffff00';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(
            this.x + Math.cos(angle) * (this.radius + 10),
            this.y + Math.sin(angle) * (this.radius + 10)
        );
        ctx.stroke();

        // Draw health indicator
        if (this.health < this.maxHealth) {
            ctx.fillStyle = '#ff0000';
            ctx.fillRect(this.x - 15, this.y - 25, 30, 4);
            ctx.fillStyle = '#00ff00';
            ctx.fillRect(this.x - 15, this.y - 25, 30 * (this.health / this.maxHealth), 4);
        }
    }
}

class Enemy {
    constructor(x, y, type = 'basic') {
        this.x = x;
        this.y = y;
        this.type = type;
        this.shouldRemove = false;

        // Set properties based on type
        switch(type) {
            case 'fast':
                this.radius = 10;
                this.speed = 3;
                this.health = 30;
                this.maxHealth = 30;
                this.damage = 15;
                this.scoreValue = 200;
                this.color = '#ff6b6b';
                break;
            case 'tank':
                this.radius = 20;
                this.speed = 1;
                this.health = 100;
                this.maxHealth = 100;
                this.damage = 30;
                this.scoreValue = 500;
                this.color = '#8b0000';
                break;
            default: // basic
                this.radius = 12;
                this.speed = 2;
                this.health = 50;
                this.maxHealth = 50;
                this.damage = 20;
                this.scoreValue = 100;
                this.color = '#ff0000';
        }

        this.shootCooldown = 0;
        this.shootDelay = 60 + Math.random() * 60; // 1-2 seconds
    }

    update(playerX, playerY, width, height) {
        // Move towards player
        const dx = playerX - this.x;
        const dy = playerY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0) {
            this.x += (dx / distance) * this.speed;
            this.y += (dy / distance) * this.speed;
        }

        // Update shoot cooldown
        if (this.shootCooldown > 0) {
            this.shootCooldown--;
        }

        // Try to shoot at player (only basic enemies shoot)
        if (this.type === 'basic' && this.shootCooldown <= 0 && distance < 200) {
            // This would create enemy bullets - simplified for now
            this.shootCooldown = this.shootDelay;
        }
    }

    takeDamage(damage) {
        this.health -= damage;
        this.health = Math.max(0, this.health);

        if (this.health <= 0) {
            this.shouldRemove = true;
        }
    }

    render(ctx) {
        // Draw enemy body
        ctx.fillStyle = this.color;
        ctx.strokeStyle = '#aa0000';
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Draw health bar if damaged
        if (this.health < this.maxHealth) {
            const barWidth = this.radius * 2;
            const barHeight = 4;

            ctx.fillStyle = '#ff0000';
            ctx.fillRect(this.x - barWidth/2, this.y - this.radius - 10, barWidth, barHeight);

            ctx.fillStyle = '#00ff00';
            ctx.fillRect(this.x - barWidth/2, this.y - this.radius - 10, barWidth * (this.health / this.maxHealth), barHeight);
        }

        // Draw type indicator
        ctx.fillStyle = '#ffffff';
        ctx.font = '12px Courier New';
        ctx.textAlign = 'center';
        let typeText = 'B';
        if (this.type === 'fast') typeText = 'F';
        if (this.type === 'tank') typeText = 'T';
        ctx.fillText(typeText, this.x, this.y + 4);
    }
}

class Bullet {
    constructor(x, y, angle, owner) {
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.owner = owner; // 'player' or 'enemy'
        this.speed = 10;
        this.radius = 3;
        this.damage = 25;
        this.shouldRemove = false;
    }

    update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;

        // Remove if off screen
        if (this.x < -10 || this.x > 810 || this.y < -10 || this.y > 610) {
            this.shouldRemove = true;
        }
    }

    render(ctx) {
        ctx.fillStyle = this.owner === 'player' ? '#ffff00' : '#ff6b6b';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();

        // Add glow effect
        ctx.shadowColor = this.owner === 'player' ? '#ffff00' : '#ff6b6b';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

class Particle {
    constructor(x, y, vx, vy, color, life) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.color = color;
        this.life = life;
        this.maxLife = life;
        this.shouldRemove = false;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.2; // Gravity
        this.life--;

        if (this.life <= 0) {
            this.shouldRemove = true;
        }
    }

    render(ctx) {
        const alpha = this.life / this.maxLife;
        ctx.fillStyle = this.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

// Initialize game when page loads
window.addEventListener('load', () => {
    new Game();
});