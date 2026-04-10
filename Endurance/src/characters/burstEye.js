
import Eye from './Eye.js';

export default class Eye_Burst extends Eye {
    constructor(scene, x, y) {
        super(scene, x, y, 'eyeBurst');

        this.health = 4;
        this.speed = 90;
        this.shootInterval = 1500;

        // Store timer so we can cancel it properly
        this.shootTimer = scene.time.addEvent({
            delay: this.shootInterval,
            loop: true,
            callback: () => {
                if (!this.active || !scene.enemyBullets) return; // Prevent your crash
                this.shootBurst();
            }
        });
    }

    update() {
        const player = this.scene.player;
        if (!player) return;

        // Move directly toward player
        const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
        this.body.setVelocity(Math.cos(angle) * this.speed, Math.sin(angle) * this.speed);

        // Damage on contact
        const dist = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
        if (dist < 35 && !this.isInvulnerable) {
            player.takeDamage?.(1);
        }
    }

    shootBurst() {
        const player = this.scene.player;
        if (!player || !this.active) return;

        const baseAngle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
        const spread = [-0.3, -0.15, 0, 0.15, 0.3]; // Burst formation

        spread.forEach(offset => {
            const bullet = this.scene.enemyBullets?.create(this.x, this.y, 'enemyBullet');
            if (!bullet) return;

            bullet.setActive(true).setVisible(true);
            bullet.body.allowGravity = false;

            const ang = baseAngle + offset;
            bullet.setVelocity(Math.cos(ang) * 200, Math.sin(ang) * 200);
        });

        // SFX for burst fire
        if (this.scene.sound.get('EnemyBullet')) {
            this.scene.sound.play('EnemyBullet', { volume: 0.8 });
        }
    }

    takeDamage(amount = 1) {
        this.health -= amount;
        if (this.health <= 0) this.killSelf();
    }

    killSelf() {
        if (this.shootTimer) this.shootTimer.remove(); // ← IMPORTANT FIX
        this.destroy();
    }
}
