export default class Obstacle {
    constructor(x, y, type) {
        this.x = x
        this.y = y
        this.type = type

        this.sounds = {
            attackSfx: new Audio('../assets/audios/slash-2.mp3'),
            samuraiDeadSfx: new Audio('../assets/audios/samurai-dead.mp3'),
        }

        this.isDead = false

        this.currentState = 'idle'

        switch (this.type) {
            case 'spike':
                this.currentState = 'drop'
                this.animations = {
                    drop: this.loadFrames([
                        'spikes.png'
                    ])
                }
                this.width = 50
                this.height = 50
                break
            case 'samurai':
                this.width = 480
                this.height = 480

                this.animations = {
                    idle: this.loadFrames([
                        'Samurai-Idle-01.png',
                        'Samurai-Idle-02.png',
                        'Samurai-Idle-03.png',
                        'Samurai-Idle-04.png',
                        'Samurai-Idle-05.png',
                        'Samurai-Idle-06.png',
                        'Samurai-Idle-07.png',
                        'Samurai-Idle-08.png',
                    ]),
                    attack: this.loadFrames([
                        'Samurai-Attack1-01.png',
                        'Samurai-Attack1-02.png',
                        'Samurai-Attack1-03.png',
                        'Samurai-Attack1-04.png',
                        'Samurai-Attack1-05.png',
                        'Samurai-Attack1-06.png',
                    ]),
                    dead: this.loadFrames([
                        'Death-01.png',
                        'Death-02.png',
                        'Death-03.png',
                        'Death-04.png',
                        'Death-05.png',
                        'Death-06.png',
                    ])
                }
                break
        }

        this.frameIndex = 0;
        this.frameTimer = 0;
        this.frameInterval = 4;
    }


    loadFrames(fileNames) {
        return fileNames.map(n => {
            const img = new Image()
            img.src = `../assets/obstacles/${n}`

            return img
        })
    }

    update(gameSpeed, player) {
        this.x -= gameSpeed

        if (this.type === 'samurai') {
            const distance = this.x - player.x

            if (distance > 0 && distance < 120) {
                this.currentState = 'attack'
                this.sounds.attackSfx.volume = 0.7
                this.sounds.attackSfx.play()
            }
        }

        const activeFrames = this.animations[this.currentState];
        if (activeFrames && activeFrames.length > 1) {
            this.frameTimer++;
            if (this.frameTimer >= this.frameInterval) {
                this.frameTimer = 0;
                this.frameIndex = (this.frameIndex + 1) % activeFrames.length;
            }
        }
    }

    samuraiDead() {
        this.currentState = 'dead'
        this.sounds.samuraiDeadSfx.volume = 0.7
        this.sounds.samuraiDeadSfx.play()
    }

    getHitboxes() {
        if (this.type === 'samurai') {
            return [
                {
                    x: this.x + (this.width * 0.40),
                    y: this.y + (this.height * 0.40),
                    width: this.width * 0.18,
                    height: this.height * 0.35
                },
                {

                    x: this.x + (this.width * 0.25),
                    y: this.y + (this.height * 0.30),
                    width: this.width * 0.15,
                    height: this.height * 0.45
                },
            ]
        }

        return [{
            x: this.x + 5,
            y: this.y + 5,
            width: this.width - 10,
            height: this.height - 5
        }];
    }

    draw(ctx) {

        // ctx.strokeStyle = "rgba(0, 255, 255, 0.7)"; // Garis cyan transparan
        // this.getHitboxes().forEach(box => {
        //     ctx.strokeRect(box.x, box.y, box.width, box.height);
        // });

        const activeFrames = this.animations[this.currentState];
        const currentImg = activeFrames ? activeFrames[this.frameIndex] : null;

        if (currentImg && currentImg.complete && currentImg.naturalWidth > 0) {
            ctx.drawImage(currentImg, this.x, this.y, this.width, this.height);
        } else {
            ctx.fillStyle = '#e74c3c';
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }
    }
}