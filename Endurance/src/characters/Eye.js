// src/characters/Eye.js
import Enemy from './Enemy.js';

export default class Eye extends Enemy {
    constructor(scene, x, y, key = 'eye') {
        super(scene, x, y, key);

        this.health = 2;
        this.speed = 120;
        this.fireRate = 1000;
        this.lastShot = 0;
    }

    update(time) {
        // override in child classes
    }

    shootAtPlayer(player, bulletsGroup, bulletSpeed = 250, spread = [0]) {
        if (time < this.lastShot + this.fireRate) return;

        spread.forEach(offset => {
            const bullet = bulletsGroup.get(this.x, this.y, 'enemyBullet');
            if (!bullet) return;

            bullet.setActive(true).setVisible(true);
            bullet.body.allowGravity = false;

            const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y) + offset;
            bullet.setVelocity(Math.cos(angle) * bulletSpeed, Math.sin(angle) * bulletSpeed);

            this.scene.time.delayedCall(3000, () => {
                bullet.setActive(false);
                bullet.setVisible(false);
                bullet.body.stop();
            });
        });

        this.lastShot = this.scene.time.now;
    }
}
