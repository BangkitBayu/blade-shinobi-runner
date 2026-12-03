const buttons = document.querySelectorAll("button");
const musicToggle = document.getElementById("toggle-music");
const aboutBtn = document.getElementById("about-btn");
const aboutModal = document.getElementById("about-modal");



const bgm = new Audio("../assets/audios/bgm.mp3")
const clickSfx = new Audio("../assets/audios/click.mp3")
const hitSfx = new Audio("../assets/audios/hit.mp3")
const gameOverSfx = new Audio("../assets/audios/gameclear.mp3")
const jumpSfx = new Audio("../assets/audios/jump.mp3")

let currentState;
bgm.loop = true;


function initializeGameStorage() {
    let data = JSON.parse(localStorage.getItem("game-storage"));
    if (!data) {
        localStorage.setItem("game-storage", JSON.stringify({
            highscore: 0,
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

musicToggle.addEventListener("click", () => {
    bgm.volume = currentState.musicMuted ? 0 : 1;
    clickSfx.volume = currentState.musicMuted ? 0 : 1;
    updateGameStorage({ key: "musicMuted", value: !currentState.musicMuted })

    if (currentState.musicMuted) {
        musicToggle.firstElementChild.setAttribute("src", "./assets/icons/sound-on.webp")
    } else {
        musicToggle.firstElementChild.setAttribute("src", "./assets/icons/sound-off.webp")
    }
})

aboutModal.addEventListener("click" , (e) => {
    if(e.target === aboutModal) {
        aboutModal.classList.remove("is-open");
    }
})

buttons.forEach((b) => {
    b.addEventListener("click", () => {
        if (currentState.musicMuted) {
            clickSfx.play();
            bgm.play();
        }
    })
})

window.addEventListener("load", () => {
    document.getElementById("copyright").innerText = new Date().getFullYear()
    initializeGameStorage();

    if (currentState.musicMuted) {
        bgm.play();
        musicToggle.firstElementChild.setAttribute("src", "./assets/icons/sound-on.webp")
    } else {
        musicToggle.firstElementChild.setAttribute("src", "./assets/icons/sound-off.webp")
    }
});




