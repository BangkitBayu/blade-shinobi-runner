import BackgroundManager from "./background.js";
import Obstacle from "./obstacle.js";
import Player from "./player.js";

const bgManager = new BackgroundManager()

const player = new Player(200, 585)
const groundLevel = 585

// Fetch HTML Elements
const buttons = document.querySelectorAll("button");
const musicToggle = document.getElementById("toggle-music");
const aboutBtn = document.getElementById("about-btn");
const aboutModal = document.getElementById("about-modal");
const howToPlayBtn = document.getElementById("how-to-play-btn")
const howToPlayModal = document.getElementById("how-to-play-modal");
const startBtn = document.getElementById("start-btn")
const welcomeScreen = document.getElementById("welcome-screen")
const gameScreen = document.getElementById("game-screen")
const gameCanvas = document.getElementById("game")
const pauseBtn = document.getElementById('pause-btn')

// Load Audios
const bgm = new Audio("../assets/audios/bgm.mp3")
const clickSfx = new Audio("../assets/audios/click.mp3")
const hitSfx = new Audio("../assets/audios/hit.mp3")
const gameOverSfx = new Audio("../assets/audios/game-over.mp3")
const jumpSfx = new Audio("../assets/audios/jump.mp3")

bgm.loop = true;
bgm.volume = 0.5
clickSfx.volume = 0.5

const gameState = {
    maxLives: 3,
    currentLive: 3,
    status: '',
}

let currentState;
let acceleration = 0.006
let gameSpeed = 6
let distance = 0
let score = 0

let obstacles = []
let spawnTimer = 0
let spawnInterval = 30

const canvas = {
    ctx: gameCanvas.getContext("2d"),
    cWidth: gameCanvas.width,
    cHeight: gameCanvas.height
}

function initializeGameStorage() {
    let data = JSON.parse(localStorage.getItem("game-storage"));
    if (!data) {
        localStorage.setItem("game-storage", JSON.stringify({
            highScore: 0,
            musicMuted: false,
        }));
    }

    currentState = data
}

function updateGameStorage({ key, value }) {
    currentState[key] = value
    localStorage.setItem("game-storage", JSON.stringify(currentState))
}

aboutBtn.addEventListener("click", () => {
    aboutModal.classList.add("is-open")
})

howToPlayBtn.addEventListener("click", () => {
    howToPlayModal.classList.add("is-open")
})

musicToggle.addEventListener("click", () => {
    bgm.volume = currentState.musicMuted ? 0 : 0.5;

    updateGameStorage({ key: "musicMuted", value: !currentState.musicMuted })

    if (currentState.musicMuted) {
        musicToggle.firstElementChild.setAttribute("src", "./assets/icons/sound-off.webp")
        bgm.pause()
        clickSfx.pause()
    } else {
        musicToggle.firstElementChild.setAttribute("src", "./assets/icons/sound-on.webp")
        bgm.play().catch(e => console.log("Audio play diblokir browser", e))
    }
})

aboutModal.addEventListener("click", (e) => {
    if (e.target === aboutModal) {
        aboutModal.classList.remove("is-open");
    }
})

howToPlayModal.addEventListener("click", (e) => {
    if (e.target === howToPlayModal) {
        howToPlayModal.classList.remove("is-open");
    }
})

buttons.forEach((b) => {
    b.addEventListener("click", () => {
        if (currentState.musicMuted) {
            clickSfx.play();
            bgm.play()
        }
    })
})

function checkCollision(rect1, rect2) {
    return (
        rect1.x < rect2.x + rect2.width &&
        rect1.x + rect1.width > rect2.x &&
        rect1.y < rect2.y + rect2.height &&
        rect1.y + rect1.height > rect2.y
    );
}

function loadLivesHud(currentPlayerLive) {
    const livesWrapper = document.getElementById('lives-wrapper')

    livesWrapper.innerHTML = ''

    for (let i = 0; i < gameState.maxLives; i++) {
        const heartImg = document.createElement('img')
        heartImg.classList.add('health-icon')

        if (i < currentPlayerLive) {
            heartImg.src = '../assets/icons/heart-full.webp'
        } else {
            heartImg.src = '../assets/icons/heart-lost.webp'
        }

        livesWrapper.appendChild(heartImg)
    }
}

function update() {
    gameSpeed = Math.min(gameSpeed + acceleration, 18)
    distance += gameSpeed

    score = Math.floor(distance * 0.025)

    document.getElementById("score").innerText = score

    bgManager.update(gameSpeed)
    player.update(groundLevel)

    spawnTimer++

    const types = ['spike', 'samurai']
    const indexType = Math.floor(Math.random() * types.length)
    const choiceType = types[indexType]

    if (spawnTimer >= spawnInterval) {
        spawnTimer = 0

        const obsY = groundLevel - (choiceType === 'samurai' ? 300 : 50)
        const spawnX = 1280 + Math.random() * 200

        obstacles.push(new Obstacle(spawnX, obsY, choiceType))

        spawnInterval = Math.floor(Math.random() * 80) + 100;
    }

    const playerBoxes = player.getHitboxes();
    for (let i = obstacles.length - 1; i >= 0; i--) {
        const obs = obstacles[i];


        obs.update(gameSpeed, player);

        let isColliding = false;


        const obstacleHitboxes = obs.getHitboxes();

        for (const pBox of playerBoxes) {
            for (const obsBox of obstacleHitboxes) {
                if (checkCollision(pBox, obsBox)) {
                    isColliding = true;
                    break;
                }
            }

            if (isColliding) break
        }

        if (isColliding) {
            if (obs.type === 'samurai' && obs.isDead) {
                continue
            }

            if (player.isAttacking && obs.type === 'samurai') {
                if (!obs.isDead) {
                    obs.isDead = true
                    obs.samuraiDead()
                    score += 150;

                    document.getElementById("score").innerText = ''
                    document.getElementById("score").innerText = score

                    setTimeout(() => {
                        const indexToRemove = obstacles.indexOf(obs)
                        if (indexToRemove !== -1) {
                            obstacles.splice(indexToRemove, 1);
                        }
                    }, 300)
                }
            } else {
                gameState.currentLive = player.takeDamage()
                loadLivesHud(gameState.currentLive)

                if (gameState.currentLive <= 0) {
                    player.dead()
                    player.y = groundLevel
                    gameState.status = "GAME OVER";
                }

                obstacles.splice(i, 1);
            }
        } else if (obs.x + obs.width < 0) {
            obstacles.splice(i, 1);
        }
    }
}


function draw() {
    canvas.ctx.clearRect(0, 0, canvas.cWidth, canvas.cHeight)


    bgManager.draw(canvas.ctx, canvas.cWidth, canvas.cHeight, score)

    player.draw(canvas.ctx)

    obstacles.forEach(obs => obs.draw(canvas.ctx));
}

function gameLoop() {
    loadLivesHud(gameState.currentLive)
    if (gameState.status === 'PLAYING') {
        update()
        draw()
        requestAnimationFrame(gameLoop)
    }

    if (gameState.status === 'PAUSED') {
        alert("PAUSED DULU")
    }

    if (gameState.status === 'GAME OVER' && gameState.currentLive <= 0) {
        if (score > currentState.highScore) {
            updateGameStorage({ key: 'highScore', value: score })
        }
        update()
        draw()
    }
}

function startGame() {
    gameState.status = "PLAYING"

    welcomeScreen.classList.remove("is-open")
    gameScreen.classList.add("is-open")

    requestAnimationFrame(gameLoop)
}


window.addEventListener("load", () => {
    initializeGameStorage();

    document.getElementById("copyright").innerText = new Date().getFullYear()

    document.querySelectorAll('.high-score-label').forEach(e => e.innerText = `Best ${currentState.highScore}`)

    if (currentState.musicMuted) {
        bgm.volume = 0
        musicToggle.firstElementChild.setAttribute("src", "./assets/icons/sound-off.webp")
    } else {
        bgm.volume = 0.5
        musicToggle.firstElementChild.setAttribute("src", "./assets/icons/sound-on.webp")
    }
});


window.addEventListener('keydown', (e) => {
    if (gameState.status !== 'PLAYING') return

    if (e.code === 'Space' || e.code === 'ArrowUp') {
        player.jump()
    }

    if (e.code === 'KeyX') {
        player.attack()
    }
})

startBtn.addEventListener("click", startGame)

pauseBtn.addEventListener('click', () => {
    gameState.status = 'PAUSED'
})

console.log(gameState.status)