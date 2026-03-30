// Game Constants
const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 400;
const GROUND_HEIGHT = 50;
const GRAVITY = 0.6;
const JUMP_FORCE = -12;
const GAME_SPEED_INITIAL = 5;
const GAME_SPEED_INCREMENT = 0.001;

// Game Variables
let canvas, ctx;
let player;
let obstacles = [];
let clouds = [];
let score = 0;
let highScore = localStorage.getItem('runnerHighScore') || 0;
let gameSpeed = GAME_SPEED_INITIAL;
let isGameRunning = false;
let animationId;
let frameCount = 0;

// Player Class
class Player {
    constructor() {
        this.width = 40;
        this.height = 60;
        this.x = 100;
        this.y = CANVAS_HEIGHT - GROUND_HEIGHT - this.height;
        this.velocityY = 0;
        this.isJumping = false;
        this.isDucking = false;
        this.color = '#667eea';
    }

    jump() {
        if (!this.isJumping) {
            this.velocityY = JUMP_FORCE;
            this.isJumping = true;
        }
    }

    duck(isDucking) {
        this.isDucking = isDucking;
        if (isDucking) {
            this.height = 30;
            this.y = CANVAS_HEIGHT - GROUND_HEIGHT - this.height;
        } else {
            this.height = 60;
            if (!this.isJumping) {
                this.y = CANVAS_HEIGHT - GROUND_HEIGHT - this.height;
            }
        }
    }

    update() {
        // Apply gravity
        this.velocityY += GRAVITY;
        this.y += this.velocityY;

        // Ground collision
        const groundY = CANVAS_HEIGHT - GROUND_HEIGHT - this.height;
        if (this.y >= groundY) {
            this.y = groundY;
            this.velocityY = 0;
            this.isJumping = false;
        }

        // Keep player in bounds
        if (this.y < 0) {
            this.y = 0;
            this.velocityY = 0;
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        
        if (this.isDucking) {
            // Draw ducking player (wider, shorter rectangle)
            ctx.beginPath();
            ctx.roundRect(this.x, this.y, this.width + 20, this.height, 5);
            ctx.fill();
            
            // Draw eye
            ctx.fillStyle = 'white';
            ctx.beginPath();
            ctx.arc(this.x + 45, this.y + 8, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'black';
            ctx.beginPath();
            ctx.arc(this.x + 47, this.y + 8, 2, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // Draw standing player
            ctx.beginPath();
            ctx.roundRect(this.x, this.y, this.width, this.height, 5);
            ctx.fill();
            
            // Draw eye
            ctx.fillStyle = 'white';
            ctx.beginPath();
            ctx.arc(this.x + 28, this.y + 15, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'black';
            ctx.beginPath();
            ctx.arc(this.x + 30, this.y + 15, 3, 0, Math.PI * 2);
            ctx.fill();
            
            // Draw smile
            ctx.strokeStyle = 'white';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(this.x + 25, this.y + 25, 8, 0.2 * Math.PI, 0.8 * Math.PI);
            ctx.stroke();
        }
    }

    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.isDucking ? this.width + 20 : this.width,
            height: this.height
        };
    }
}

// Obstacle Class
class Obstacle {
    constructor(type) {
        this.type = type;
        this.x = CANVAS_WIDTH;
        this.markedForDeletion = false;
        
        if (type === 'ground') {
            this.width = 30;
            this.height = 40 + Math.random() * 20;
            this.y = CANVAS_HEIGHT - GROUND_HEIGHT - this.height;
            this.color = '#e74c3c';
        } else if (type === 'air') {
            this.width = 35;
            this.height = 35;
            this.y = CANVAS_HEIGHT - GROUND_HEIGHT - 90 - Math.random() * 30;
            this.color = '#f39c12';
        }
    }

    update() {
        this.x -= gameSpeed;
        if (this.x + this.width < 0) {
            this.markedForDeletion = true;
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        
        if (this.type === 'ground') {
            // Draw spike-like obstacle
            ctx.beginPath();
            ctx.moveTo(this.x, this.y + this.height);
            ctx.lineTo(this.x + this.width / 2, this.y);
            ctx.lineTo(this.x + this.width, this.y + this.height);
            ctx.closePath();
            ctx.fill();
        } else {
            // Draw flying obstacle (bird-like)
            ctx.beginPath();
            ctx.ellipse(this.x + this.width/2, this.y + this.height/2, 
                       this.width/2, this.height/3, 0, 0, Math.PI * 2);
            ctx.fill();
            
            // Wing
            ctx.fillStyle = '#e67e22';
            ctx.beginPath();
            ctx.ellipse(this.x + this.width/2, this.y + this.height/2 - 10, 
                       15, 8, 0.3, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }
}

// Cloud Class
class Cloud {
    constructor() {
        this.x = CANVAS_WIDTH + Math.random() * 200;
        this.y = Math.random() * 150;
        this.width = 60 + Math.random() * 40;
        this.speed = 0.5 + Math.random() * 0.5;
        this.markedForDeletion = false;
    }

    update() {
        this.x -= this.speed;
        if (this.x + this.width < -100) {
            this.markedForDeletion = true;
        }
    }

    draw() {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, 20, 0, Math.PI * 2);
        ctx.arc(this.x + 25, this.y - 10, 25, 0, Math.PI * 2);
        ctx.arc(this.x + 50, this.y, 20, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Initialize Game
function init() {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;
    
    player = new Player();
    obstacles = [];
    clouds = [];
    score = 0;
    gameSpeed = GAME_SPEED_INITIAL;
    frameCount = 0;
    
    document.getElementById('high-score').textContent = highScore;
    document.getElementById('score').textContent = score;
}

// Spawn Obstacles
function spawnObstacle() {
    const type = Math.random() > 0.6 ? 'air' : 'ground';
    obstacles.push(new Obstacle(type));
}

// Check Collision
function checkCollision(player, obstacle) {
    const playerBounds = player.getBounds();
    const obstacleBounds = obstacle.getBounds();
    
    return !(playerBounds.x + playerBounds.width < obstacleBounds.x ||
             playerBounds.x > obstacleBounds.x + obstacleBounds.width ||
             playerBounds.y + playerBounds.height < obstacleBounds.y ||
             playerBounds.y > obstacleBounds.y + obstacleBounds.height);
}

// Update Score
function updateScore() {
    frameCount++;
    if (frameCount % 10 === 0) {
        score++;
        document.getElementById('score').textContent = score;
        
        // Increase game speed gradually
        gameSpeed += GAME_SPEED_INCREMENT;
    }
}

// Draw Ground
function drawGround() {
    ctx.fillStyle = '#2ecc71';
    ctx.fillRect(0, CANVAS_HEIGHT - GROUND_HEIGHT, CANVAS_WIDTH, GROUND_HEIGHT);
    
    // Add some detail to the ground
    ctx.fillStyle = '#27ae60';
    for (let i = 0; i < CANVAS_WIDTH; i += 20) {
        ctx.fillRect(i, CANVAS_HEIGHT - GROUND_HEIGHT, 10, 5);
    }
}

// Draw Sky
function drawSky() {
    const gradient = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT - GROUND_HEIGHT);
    gradient.addColorStop(0, '#87CEEB');
    gradient.addColorStop(1, '#E0F6FF');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT - GROUND_HEIGHT);
}

// Game Loop
function gameLoop() {
    if (!isGameRunning) return;
    
    // Clear canvas
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    // Draw background
    drawSky();
    
    // Update and draw clouds
    if (Math.random() < 0.01) {
        clouds.push(new Cloud());
    }
    clouds.forEach(cloud => {
        cloud.update();
        cloud.draw();
    });
    clouds = clouds.filter(cloud => !cloud.markedForDeletion);
    
    // Draw ground
    drawGround();
    
    // Spawn obstacles
    if (frameCount % Math.floor(100 / gameSpeed) === 0 && Math.random() < 0.7) {
        spawnObstacle();
    }
    
    // Update and draw obstacles
    obstacles.forEach(obstacle => {
        obstacle.update();
        obstacle.draw();
        
        // Check collision
        if (checkCollision(player, obstacle)) {
            gameOver();
        }
    });
    obstacles = obstacles.filter(obstacle => !obstacle.markedForDeletion);
    
    // Update and draw player
    player.update();
    player.draw();
    
    // Update score
    updateScore();
    
    animationId = requestAnimationFrame(gameLoop);
}

// Start Game
function startGame() {
    init();
    isGameRunning = true;
    document.getElementById('startBtn').classList.add('hidden');
    document.getElementById('gameOver').classList.add('hidden');
    gameLoop();
}

// Game Over
function gameOver() {
    isGameRunning = false;
    cancelAnimationFrame(animationId);
    
    // Update high score
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('runnerHighScore', highScore);
        document.getElementById('high-score').textContent = highScore;
    }
    
    // Show game over screen
    document.getElementById('final-score').textContent = score;
    document.getElementById('gameOver').classList.remove('hidden');
}

// Event Listeners
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        if (isGameRunning) {
            player.jump();
        }
    }
    if (e.code === 'ArrowDown') {
        e.preventDefault();
        if (isGameRunning) {
            player.duck(true);
        }
    }
});

document.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowDown') {
        player.duck(false);
    }
});

document.getElementById('startBtn').addEventListener('click', startGame);
document.getElementById('restartBtn').addEventListener('click', startGame);

// Initialize on load
window.addEventListener('load', () => {
    init();
    drawSky();
    drawGround();
    player.draw();
});
