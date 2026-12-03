const buttons = document.querySelectorAll("button");

const bgm =  new Audio("../assets/audios/bgm.mp3")
const clickSfx =  new Audio("../assets/audios/click.mp3")
const hitSfx =  new Audio("../assets/audios/hit.mp3")
const gameOverSfx =  new Audio("../assets/audios/gameclear.mp3")
const jumpSfx = new Audio("../assets/audios/jump.mp3")

bgm.loop = true;


buttons.forEach((b) => {
    b.addEventListener("click", () => {
        clickSfx.play();
    })
})

window.addEventListener("load", () => {
    bgm.play();
});




