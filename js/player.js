export default class Player {
    constructor(x, y) {
        // Sounds
        this.sounds = {
            runSfx: new Audio('../assets/audios/run.mp3'),
            jumpSfx: new Audio('../assets/audios/jump.mp3'),
            attackSfx: new Audio('../assets/audios/slash.mp3'),
            hurtSfx: new Audio('../assets/audios/hurt.mp3'),
            gameOverSfx: new Audio('../assets/audios/game-over.mp3')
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

        this.lives = 3;
        this.isInvincible = false;
        this.invincibleTimer = 0;

        // Animasi Frame
        this.currentState = 'run'; // 'run', 'jump', 'attack', 'slide' , 'hurt'
        this.frameIndex = 0;
        this.frameTimer = 0;
        this.frameInterval = 4;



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
                'Run__009.png'
            ]),
            jump: this.loadFrames([
                'Jump__000.png',
                'Jump__001.png',
                'Jump__002.png',
                'Jump__003.png',
                'Jump__004.png',
                'Jump__005.png',
                'Jump__006.png',
                'Jump__007.png',
                'Jump__008.png',
                'Jump__009.png',
            ]),
            attack: this.loadFrames([
                'Attack__000.png',
                'Attack__001.png',
                'Attack__002.png',
                'Attack__003.png',
                'Attack__004.png',
                'Attack__005.png',
                'Attack__006.png',
                'Attack__007.png',
                'Attack__008.png',
                'Attack__009.png',
            ]),
            dead: this.loadFrames([
                'Dead__000.png',
                'Dead__001.png',
                'Dead__002.png',
                'Dead__003.png',
                'Dead__004.png',
                'Dead__005.png',
                'Dead__006.png',
                'Dead__007.png',
                'Dead__008.png',
                'Dead__009.png',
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

    takeDamage() {
        if (this.isInvincible) return

        this.lives--
        this.isInvincible = true
        this.invincibleTimer = 60
        this.sounds.hurtSfx.volume = 0.5
        this.sounds.hurtSfx.play()

        return this.lives
    }

    dead() {
        this.sounds.gameOverSfx.volume = 0.5
        this.sounds.gameOverSfx.play()
        this.currentState = 'dead'
    }

    jump() {
        if (this.isGrounded) {
            this.vy = this.jumpPower
            this.isGrounded = false;
            this.jumpCount = 1;
            this.currentState = 'jump';
            this.sounds.jumpSfx.play()
            this.sounds.jumpSfx.volume = 0.5
        } else if (this.jumpCount < this.maxJumps) {
            this.vy = this.jumpPower * 0.9;
            this.jumpCount = 2;
            this.currentState = 'jump';
            this.sounds.jumpSfx.play()
            this.sounds.jumpSfx.volume = 0.5
        }
    }

    attack() {
        if (!this.isAttacking) {
            this.isAttacking = true;
            this.currentState = 'attack';
            this.sounds.attackSfx.play()
            this.sounds.attackSfx.volume = 0.5
            this.attackTimer = 40;
        }
    }

    update(groundLevelY) {
        if (this.currentState === 'run') {
            this.sounds.runSfx.volume = 0.5
            this.sounds.runSfx.play()
        }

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

        if (this.isAttacking) {
            this.attackTimer--;
            if (this.attackTimer <= 0) {
                this.isAttacking = false;
                this.currentState = this.isGrounded ? 'run' : 'jump';
            }
        }

        if (this.isInvincible) {
            this.invincibleTimer--;
            if (this.invincibleTimer <= 0) {
                this.isInvincible = false;
            }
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

    getHitboxes() {
        return [
            // Hitbox body
            {
                x: this.x + (this.width * 0.10),
                y: this.y + (this.height * 0.05),
                width: this.width * 0.85,
                height: this.height * 0.90
            },
            // Hitbox sword
            {
                x: this.x + (this.width * 0.70),
                y: this.y + (this.height * 0.10),
                width: this.width * 0.40,
                height: this.height * 0.85  
            }
        ]
    }

    draw(ctx) {
        // ctx.strokeStyle = "rgba(255, 0, 0, 0.7)"; // Garis cyan transparan
        // this.getHitboxes().forEach(box => {
        //     ctx.strokeRect(box.x, box.y, box.width, box.height);
        // });

        const frames = this.animations[this.currentState];
        const currentImg = frames ? frames[this.frameIndex] : null;

        ctx.drawImage(currentImg, this.x, this.y, this.width, this.height);
    }

}