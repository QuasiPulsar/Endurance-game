import Eye from './Eye.js';

export default class Eye_Fan extends Eye {
    constructor(scene, x, y) {
        super(scene, x, y, 'eyeFan');

        this.health = 2;
        this.speed = 120;
        this.fireRate = 1500; // time between fan shots
        this.fanSpread = 5; // number of bullets
        this.fanAngle = 0.6; // total spread in radians
        this.lastShot = 0;
    }

    update(time) {
        const player = this.scene.player;
        if (!player) return;

        // Track player slowly
        const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
        this.body.setVelocity(Math.cos(angle) * this.speed, Math.sin(angle) * this.speed);

        // Shoot fan
        this.shootFan(time, player);
    }

    shootFan(time, player) {
        if (time < this.lastShot + this.fireRate) return;

        const bulletSpeed = 250;
        const baseAngle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
        const startAngle = baseAngle - this.fanAngle / 2;
        const angleStep = this.fanAngle / (this.fanSpread - 1);

        for (let i = 0; i < this.fanSpread; i++) {
            const angle = startAngle + angleStep * i;
            const bullet = this.scene.enemyBullets.create(this.x, this.y, 'enemyBullet');
            if (!bullet) continue;

            bullet.setActive(true).setVisible(true);
            bullet.body.allowGravity = false;
            bullet.setVelocity(Math.cos(angle) * bulletSpeed, Math.sin(angle) * bulletSpeed);
        }

        this.lastShot = time;
    }
}
