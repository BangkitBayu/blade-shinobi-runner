export default class BackgroundManager {
    #bgSources
    #bgImages
    #isLoaded
    #bridgeImg
    #scorePerLevel

    constructor() {
        this.#bgSources = [
            '../assets/backgrounds/bg-level1.webp',
            '../assets/backgrounds/bg-level2.webp',
            '../assets/backgrounds/bg-level3.webp',
            '../assets/backgrounds/bg-level4.webp'
        ]

        this.#bgImages = []

        this.#isLoaded = false

        this.#bridgeImg = new Image()

        this.#bridgeImg.src = '../assets/backgrounds/bridge.webp'

        this.#scorePerLevel = 500

        this.loadImages()
    }

    loadImages() {
        let loadedCount = 0
        const totalImages = this.#bgSources.length

        this.#bgImages = this.#bgSources.map(src => {
            const img = new Image()

            img.src = src

            img.onload = () => {
                loadedCount++;
                if (loadedCount === totalImages) {
                    this.#isLoaded = true;
                }
            };

            return img
        })
    }

    update() {

    }

    /**
     * Menggambar background permainan
     * 
     * @param {object} ctx - Canvas context
     * @param {number} canvasWidth - Canvas width
     * @param {number} canvasHeight - Height canvas
     * @param {number} currentScore - Current score
    */
    draw(ctx, canvasWidth, canvasHeight, currentScore) {
        if (!this.#isLoaded) return

        let targetIndex = Math.floor(currentScore / this.#scorePerLevel)

        let activeBgIndex = Math.min(targetIndex, this.#bgImages.length - 1)
        let currentBg = this.#bgImages[activeBgIndex]

        ctx.drawImage(currentBg, 0, 0, canvasWidth, canvasHeight)
    }
}