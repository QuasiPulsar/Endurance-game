// src/characters/Zombie.js
import Enemy from './Enemy.js';

export default class Zombie extends Enemy {
    constructor(scene, x, y) {
        super(scene, x, y, 'zombie');

        this.health = 3;
        this.speed = 80;
        this.damage = 1;
    }

    update(time) {
        if (!this.body || !this.scene.player) return;

        const player = this.scene.player;
        const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);

        this.body.setVelocity(Math.cos(angle) * this.speed, Math.sin(angle) * this.speed);

        // Deal damage on contact
        const dist = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
        if (dist < 30) {
            player.takeDamage(this.damage);
        }
    }
}
