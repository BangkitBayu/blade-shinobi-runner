const buttons = document.querySelectorAll("button");
const musicToggle = document.getElementById("toggle-music");
const aboutBtn = document.getElementById("about-btn");
const aboutModal = document.getElementById("about-modal");
const howToPlayBtn = document.getElementById("how-to-play-btn")
const howToPlayModal = document.getElementById("how-to-play-modal");

const bgm = new Audio("../assets/audios/bgm.mp3")
const clickSfx = new Audio("../assets/audios/click.mp3")
const hitSfx = new Audio("../assets/audios/hit.mp3")
const gameOverSfx = new Audio("../assets/audios/game-over.mp3")
const jumpSfx = new Audio("../assets/audios/jump.mp3")

bgm.loop = true;

let currentState;

function initializeGameStorage() {
    let data = JSON.parse(localStorage.getItem("game-storage"));
    if (!data) {
        localStorage.setItem("game-storage", JSON.stringify({
            highScore: 10,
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
    bgm.volume = currentState.musicMuted ? 0 : 1;
    clickSfx.volume = currentState.musicMuted ? 0 : 1;

    updateGameStorage({ key: "musicMuted", value: !currentState.musicMuted })

    if (currentState.musicMuted) {
        musicToggle.firstElementChild.setAttribute("src", "./assets/icons/sound-off.webp")
        bgm.pause()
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

window.addEventListener("load", () => {
    initializeGameStorage();

    document.getElementById("copyright").innerText = new Date().getFullYear()
    document.getElementById("high-score").innerText = `High score ${currentState.highScore}`

    if (currentState.musicMuted) {
        bgm.volume = 0
        musicToggle.firstElementChild.setAttribute("src", "./assets/icons/sound-off.webp")
    } else {
        bgm.volume = 1
        musicToggle.firstElementChild.setAttribute("src", "./assets/icons/sound-on.webp")
    }
});




