export default class Player {
    constructor(x, y) {
        // Sounds
        this.sounds = {
            runSfx: new Audio('../assets/audios/run.mp3')
        }

        // PLAYER
        this.x = x
        this.y = y
        this.width = 100;
        this.height = 100;
        this.defaultHeight = 100;

        // Physics
        this.vy = 0;
        this.gravity = 0.6;
        this.jumpPower = -12;
        this.isGrounded = false;
        this.jumpCount = 0;
        this.maxJumps = 2; // Mendukung Double Jump

        // Status Aksi
        this.isAttacking = false;
        this.attackTimer = 0;
        this.isSliding = false;
        this.slideTimer = 0;

        // Animasi Frame
        this.currentState = 'run'; // 'run', 'jump', 'attack', 'slide'
        this.frameIndex = 0;
        this.frameTimer = 0;
        this.frameInterval = 3;

        this.animations = {
            run: this.loadFrames([
                'Run__000.png',
                'Run__001.png',
                'Run__002.png',
                'Run__003.png',
                'Run__004.png',
                'Run__005.png',
                'Run__006.png',
                'Run__007.png',
                'Run__008.png',
                'Run__009.png',
            ])
        }
    }

    loadFrames(fileNames) {
        return fileNames.map(n => {
            const img = new Image()
            img.src = `../assets/sprites/player/${n}`

            return img
        })
    }

    update(groundLevelY) {
        this.vy += this.gravity
        this.y += this.vy

        if (this.y + this.height >= groundLevelY) {
            this.y = groundLevelY - this.height;
            this.vy = 0;
            this.isGrounded = true;
            this.jumpCount = 0;

            if (!this.isAttacking && !this.isSliding) {
                this.currentState = 'run';
            }
        }

        switch (this.currentState) {
            case 'run':
                this.sounds.runSfx.volume = 0.5
                this.sounds.runSfx.play()
        }

        this.frameTimer++;
        if (this.frameTimer >= this.frameInterval) {
            this.frameTimer = 0;
            const frames = this.animations[this.currentState];
            if (frames && frames.length > 0) {
                this.frameIndex = (this.frameIndex + 1) % frames.length;
            }
        }
    }

    draw(ctx) {
        const frames = this.animations[this.currentState];
        const currentImg = frames ? frames[this.frameIndex] : null;

        ctx.drawImage(currentImg, this.x, this.y, this.width, this.height);
    }

}