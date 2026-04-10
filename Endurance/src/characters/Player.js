// src/characters/Player.js
export default class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'player');

        this.invincible = false;
        this.invincibleTime = 500;

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);

        // Player properties
        this.speed = 200;
        this.maxHealth = 5;
        this.health = this.maxHealth;
        this.lastShot = 0;
        this.fireRate = 300; // ms

        // Bullet pool
        this.bullets = scene.physics.add.group({
            classType: Phaser.Physics.Arcade.Image,
            maxSize: 50,
            runChildUpdate: true
        });

        // Reference to scene for SFX
        this.scene = scene;
    }



    move(cursors, keys) {
        if (!this.body) return; // safe check

        let velocityX = 0;
        let velocityY = 0;

        if (cursors.left.isDown || keys.A.isDown) velocityX = -this.speed;
        else if (cursors.right.isDown || keys.D.isDown) velocityX = this.speed;

        if (cursors.up.isDown || keys.W.isDown) velocityY = -this.speed;
        else if (cursors.down.isDown || keys.S.isDown) velocityY = this.speed;

        this.setVelocity(velocityX, velocityY);
    }

    shoot(pointer) {
        if (!pointer) return;
        const time = this.scene.time.now;

        if (time < this.lastShot + this.fireRate) return;

        const bullet = this.bullets.get(this.x, this.y, 'playerBullet');
        if (!bullet) return;

        bullet.setActive(true).setVisible(true);
        bullet.body.allowGravity = false;

        const angle = Phaser.Math.Angle.Between(this.x, this.y, pointer.worldX, pointer.worldY);
        const speed = 400;
        bullet.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed);

        // Play bullet sound safely
        const sfx = this.scene.sound.get('PlayerBullet') || this.scene.sound.add('PlayerBullet', { volume: 0.5 });
        sfx.play();

        // Recycle bullet after 2 seconds
        this.scene.time.delayedCall(2000, () => {
            if (bullet && bullet.body) {
                bullet.setActive(false);
                bullet.setVisible(false);
                bullet.body.stop();
            }
        });

        this.lastShot = time;
    }

    takeDamage(amount = 1) {
        if (this.invincible) return;  // ignore hit if still immune

        this.health -= amount;
        this.setInvincible();

        if (this.health <= 0) {
            this.health = 0;
            if (this.scene.bgMusic?.isPlaying) this.scene.bgMusic.stop();
            if (this.scene.bossMusic?.isPlaying) this.scene.bossMusic.stop();
            this.scene.scene.start('GameOverScene', { score: this.scene.score });
        }

        // Update HP bar
        const hpPercent = Phaser.Math.Clamp(this.health / this.maxHealth, 0, 1);
        this.scene.playerHealthBarFG.width = 196 * hpPercent;
    }

    setInvincible() {
        this.invincible = true;
        this.setTint(0xff5555); // visual feedback (optional)

        this.scene.time.delayedCall(this.invincibleTime, () => {
            this.invincible = false;
            this.clearTint();
        });
    }
}
