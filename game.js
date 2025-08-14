const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game objects
const rocket = {
    x: canvas.width / 2,
    y: canvas.height - 50,
    width: 20,
    height: 40,
    color: 'white',
    vx: 0,
    vy: 0,
    thrust: -0.1,
    angle: 0,
    engineOn: false
};

const platform = {
    x: Math.random() * (canvas.width - 100),
    y: 50,
    width: 100,
    height: 10,
    color: 'green'
};

// Keyboard input
const keys = {
    ArrowUp: false,
    ArrowLeft: false,
    ArrowRight: false
};

let gameOver = false;

window.addEventListener('keydown', (e) => {
    if (e.key in keys) {
        keys[e.key] = true;
    }
    if (e.key === 'r' && gameOver) {
        resetGame();
    }
});

window.addEventListener('keyup', (e) => {
    if (e.key in keys) {
        keys[e.key] = false;
    }
});


function drawRocket() {
    ctx.save();
    ctx.translate(rocket.x, rocket.y);
    ctx.rotate(rocket.angle);
    ctx.fillStyle = rocket.color;
    ctx.fillRect(-rocket.width / 2, -rocket.height / 2, rocket.width, rocket.height);
    if (rocket.engineOn) {
        ctx.fillStyle = 'orange';
        ctx.fillRect(-rocket.width / 4, rocket.height / 2, rocket.width / 2, 10);
    }
    ctx.restore();
}

function drawPlatform() {
    ctx.fillStyle = platform.color;
    ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
}

const gravity = 0.005;

function update() {
    // Handle input
    rocket.engineOn = false;
    if (keys.ArrowUp) {
        // Apply thrust in the direction of the rocket
        rocket.vx += Math.sin(rocket.angle) * -rocket.thrust;
        rocket.vy += Math.cos(rocket.angle) * rocket.thrust;
        rocket.engineOn = true;
    }
    if (keys.ArrowLeft) {
        rocket.angle -= 0.05;
    }
    if (keys.ArrowRight) {
        rocket.angle += 0.05;
    }

    // Apply gravity
    rocket.vy += gravity;

    // Update rocket position
    rocket.x += rocket.vx;
    rocket.y += rocket.vy;

    // Collision detection with platform
    if (rocket.x > platform.x && rocket.x < platform.x + platform.width &&
        rocket.y + rocket.height / 2 > platform.y && rocket.y + rocket.height / 2 < platform.y + platform.height) {
        // Check for safe landing
        if (Math.abs(rocket.vx) < 0.2 && Math.abs(rocket.vy) < 0.2 && Math.abs(rocket.angle) < 0.1) {
            endGame("You win! Press R to restart.");
        } else {
            endGame("You lose! Press R to restart.");
        }
        return;
    }

    // Collision detection with canvas boundaries
    if (rocket.x < 0 || rocket.x > canvas.width || rocket.y < 0 || rocket.y > canvas.height) {
        endGame("You lose! Press R to restart.");
        return;
    }

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw game objects
    drawRocket();
    drawPlatform();


    // Game loop
    requestAnimationFrame(update);
}

function endGame(message) {
    gameOver = true;
    ctx.fillStyle = 'white';
    ctx.font = '30px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(message, canvas.width / 2, canvas.height / 2);
}

function resetGame() {
    gameOver = false;
    rocket.x = canvas.width / 2;
    rocket.y = canvas.height - 50;
    rocket.vx = 0;
    rocket.vy = 0;
    rocket.angle = 0;
    platform.x = Math.random() * (canvas.width - 100);
    update();
}

update();
