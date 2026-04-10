// src/characters/dodgeEye.js
import Eye from './Eye.js';

export default class Eye_Dodge extends Eye {
    constructor(scene, x, y) {
        super(scene, x, y, 'eyeDodge');

        this.health = 3;
        this.speed = 120; // vertical speed toward player
        this.contactDamage = 0; // no contact damage, only explosion
        this.explosionRadius = 80;

        // Zigzag parameters
        this.zigzagAmplitude = 50; 
        this.zigzagFrequency = 0.05; 
    }

    update(time) {
        const player = this.scene.player;
        if (!player) return;

        // Move toward player on Y axis
        const angleY = Math.sign(player.y - this.y);
        this.body.setVelocityY(angleY * this.speed);

        // Zigzag on X axis
        this.body.setVelocityX(Math.sin(this.y * this.zigzagFrequency) * this.zigzagAmplitude);
    }

    takeDamage(amount = 1) {
        this.health -= amount;

        if (this.health <= 0) {
            this.explode();
        }
    }

    explode() {
        const player = this.scene.player;
        if (player) {
            const dist = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
            if (dist <= this.explosionRadius) {
                if (player.takeDamage) player.takeDamage(1);

                // Update health bar
                const hpPercent = Phaser.Math.Clamp(player.health / player.maxHealth, 0, 1);
                this.scene.playerHealthBarFG.width = 196 * hpPercent;

                // Check if player dead
                if (player.health <= 0) {
                    if (this.scene.bgMusic?.isPlaying) this.scene.bgMusic.stop();
                    if (this.scene.bossMusic?.isPlaying) this.scene.bossMusic.stop();
                    this.scene.scene.start('GameOverScene', { score: this.scene.score });
                }
            }
        }

        // Optional visual explosion
        const explosion = this.scene.add.circle(this.x, this.y, this.explosionRadius, 0xff0000, 0.5);
        this.scene.time.delayedCall(300, () => explosion.destroy());

        // Optional SFX
        if (this.scene.sound.get('EnemyBullet')) {
            this.scene.sound.play('EnemyBullet', { volume: 1 });
        }

        // Destroy the enemy
        this.destroy();
    }
}
