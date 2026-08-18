const d = document.getElementById('d');
const bgCtx = d.getContext('2d');

function resize(){
    d.width = window.innerWidth;
    d.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

let time = 0;

function drawWaves(){
    bgCtx.fillStyle = '#0a0014';
    bgCtx.fillRect(0, 0, d.width, d.height);

    const waveConfigs = [
        { amplitude: 60, frequency: 0.008, speed: 0.02, color: 'rgba(180, 100, 255, 0.5)', yOffset: 0.3 },
        { amplitude: 40, frequency: 0.012, speed: 0.015, color: 'rgba(120, 60, 255, 0.4)', yOffset: 0.5 },
        { amplitude: 80, frequency: 0.006, speed: 0.025, color: 'rgba(220, 150, 255, 0.3)', yOffset: 0.7 },
        { amplitude: 50, frequency: 0.01, speed: 0.018, color: 'rgba(255, 180, 255, 0.35)', yOffset: 0.1 },
        { amplitude: 70, frequency: 0.005, speed: 0.03, color: 'rgba(160, 80, 220, 0.4)', yOffset: 0.9 }
    ];

    waveConfigs.forEach(wave =>{
        bgCtx.beginPath();
        bgCtx.strokeStyle = wave.color;
        bgCtx.lineWidth = 2;

        const baseY = d.height * wave.yOffset;

        for (let x = 0; x <= d.width; x += 2){
            const y = baseY + Math.sin(x*wave.frequency + time * wave.speed) *wave.amplitude;
            if (x=== 0){
                bgCtx.moveTo(x, y);
            } else {
                bgCtx.lineTo(x, y);
            }
        }
        bgCtx.stroke();
    });
    time++;
    requestAnimationFrame(drawWaves);
}

drawWaves();

const gameCanvas = document.getElementById('e');
const gameCtx = gameCanvas.getContext('2d');

const GAME_WIDTH = gameCanvas.width;
const GAME_HEIGHT = gameCanvas.height;

const PADDLE_WIDTH = 10;
const PADDLE_HEIGHT = 80;
const PADDLE_SPEED = 6;
const BALL_SIZE = 10;
const BALL_SPEED= 5;

const player = {
    x:20,
    y: GAME_HEIGHT / 2 - PADDLE_HEIGHT / 2,
    width: PADDLE_WIDTH,
    height: PADDLE_HEIGHT,
    score:0,
};

const ai ={
    x: GAME_WIDTH -20 - PADDLE_WIDTH,
    y: GAME_HEIGHT / 2 - PADDLE_HEIGHT / 2,
    width: PADDLE_WIDTH,
    height: PADDLE_HEIGHT,
    score: 0,
};


const ball = {
    x: GAME_WIDTH / 2,
    y: GAME_HEIGHT / 2,
    size: BALL_SIZE,
    speedX: BALL_SPEED,
    speedY: BALL_SPEED
};

const keys = {};

document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

function resetBall(){
    ball.x = GAME_WIDTH / 2;
    ball.y = GAME_HEIGHT / 2;
    ball.speedX = -Math.sign(ball.speedX) * BALL_SPEED;
    ball.speedY = BALL_SPEED * (Math.random() > 0.5 ? 1 : -1);
}

function updatePlayer(){
    if (keys['ArrowUp'] || keys['w']){
        player.y -= PADDLE_SPEED;
    }
    if (keys['ArrowDown'] || keys['s']){
        player.y += PADDLE_SPEED;
    }
    player.y = Math.max(0, Math.min(GAME_HEIGHT - player.height, player.y));
}

function updateAI(){
    const aiCenter = ai.y + ai.height / 2;
    const ballY = ball.y;

    if (aiCenter < ballY - 10){
        ai.y += PADDLE_SPEED * 0.7;
    } else if (aiCenter > ballY + 10){
        ai.y -= PADDLE_SPEED * 0.7;
    }
    ai.y = Math.max(0, Math.min(GAME_HEIGHT - ai.height, ai.y));
}

function updateBall(){
    ball.x += ball.speedX;
    ball.y += ball.speedY;

    if (ball.y <= 0 || ball.y >= GAME_HEIGHT - ball.size){
        ball.speedY = -ball.speedY;
    }

    if (
        ball.x <= player.x + player.width &&
        ball.x >= player.x &&
        ball.y + ball.size >= player.y &&
        ball.y <= player.y + player.height
    ){
        ball.speedX = Math.abs(ball.speedX) * 1.05;
        const hitPos = (ball.y - player.y) / player.height;
        ball.speedY = (hitPos - 0.5) * 10;
    }

    if (
        ball.x + ball.size >= ai.x &&
        ball.x <= ai.x + ai.width &&
        ball.y + ball.size >= ai.y &&
        ball.y <= ai.y + ai.height
    ){
        ball.speedX = -Math.abs(ball.speedX) * 1.05;
        const hitPos = (ball.y - ai.y) / ai.height;
        ball.speedY = (hitPos - 0.5) * 10;
    }

    if (ball.x < 0){
        ai.score++;
        resetBall();
    }
    if (ball.x > GAME_WIDTH){
        player.score++;
        resetBall();
    }
}

function drawGame(){
    gameCtx.fillStyle = '#0e001c93';
    gameCtx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    gameCtx.strokeStyle = 'rgba(251, 213, 233, 0.2)';
    gameCtx.setLineDash([10, 10]);
    gameCtx.beginPath();
    gameCtx.moveTo(GAME_WIDTH / 2, 0);
    gameCtx.lineTo(GAME_WIDTH / 2, GAME_HEIGHT);
    gameCtx.stroke();
    gameCtx.setLineDash([]);

    gameCtx.fillStyle = 'rgb(251, 213, 233)';
    gameCtx.fillRect(player.x, player.y, player.width, player.height);
    gameCtx.fillRect(ai.x, ai.y, ai.width, ai.height);

    gameCtx.fillRect(ball.x, ball.y, ball.size, ball.size);

    gameCtx.font = '32px Impact, sans-serif';
    gameCtx.textAlign = 'center';
    gameCtx.fillText(player.score, GAME_WIDTH / 4, 40);
    gameCtx.fillText(ai.score, GAME_WIDTH * 3 / 4, 40)
}

function gameLoop(){
    updatePlayer();
    updateAI();
    updateBall();
    drawGame();
    requestAnimationFrame(gameLoop);
}

gameLoop();