// src/characters/Enemy.js
export default class Enemy extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, key = 'enemy') {
        super(scene, x, y, key);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.body.setCollideWorldBounds(true);
        this.body.setVelocity(0, 0);

        this.health = 1;
        this.speed = 100;
        this.fireRate = 1000;
        this.lastShot = 0;
    }

    takeDamage(amount = 1) {
        this.health -= amount;
        if (this.health <= 0) this.destroy();
    }

    update(time) {
        // override in child classes
    }
}
