export default class Obstacle {
    constructor(x, y, type) {
        this.x = x
        this.y = y
        this.width = 50
        this.height = 50
        this.type = type

        this.img = new Image()

        switch (this.type) {
            case 'spike':
                this.img.src = '../assets/obstacles/spikes.png'
        }
    }

    update(gameSpeed) {
        this.x -= gameSpeed
    }

    getHitbox() {
        return {
            x: this.x + 5,
            y: this.y + 5,
            width: this.width - 10,
            height: this.height - 5
        };
    }

    draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height)
    }
}