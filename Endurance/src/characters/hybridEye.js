// src/characters/hybridEye.js
import Eye from "./Eye.js";

export default class Eye_Hybrid extends Eye {
    constructor(scene, x, y) {
        super(scene, x, y, "eyeHybrid");

        this.maxHealth = 45;
        this.health = this.maxHealth;
        this.speed = 50;                    // Very slow
        this.fireRate = 2000;               // Shoots less often but stronger
        this.shieldCount = 10;
        this.shieldRadius = 90;
        this.rotationSpeed = 0.015;
        this.proximityDamage = 2;

        this.shieldBullets = [];
        this.createShield();

        // Fire patterns — Fan + Burst
        this.fireTimer = scene.time.addEvent({
            delay: this.fireRate,
            loop: true,
            callback: () => {
                if (!this.active) return;
                this.shootBurst();
                this.shootFan();
            }
        });
    }

    update() {
        const player = this.scene.player;
        if (!player) return;

        // 🔥 Slow homing
        const ang = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
        this.body.setVelocity(Math.cos(ang) * this.speed, Math.sin(ang) * this.speed);

        // 🔥 Rotate shield
        this.rotateShield(this.scene.time.now);

        // 🔥 Player proximity damage if too close
        const dist = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
        if (dist < this.shieldRadius - 25) {
            player.takeDamage?.(this.proximityDamage);
        }
    }

    // ======================================================
    //  SHIELD LOGIC
    // ======================================================
    createShield() {
        for (let i = 0; i < this.shieldCount; i++) {
            let orb = this.scene.add.sprite(this.x, this.y, "enemyBullet");
            this.scene.physics.add.existing(orb);
            orb.setVisible(true).setScale(0.9);
            orb.body.setCircle(6);
            orb.body.setImmovable(true);

            this.shieldBullets.push(orb);
        }
    }

    rotateShield(time) {
        this.shieldBullets.forEach((orb, i) => {
            const a = time * this.rotationSpeed + (i * (Math.PI * 2 / this.shieldCount));
            orb.x = this.x + Math.cos(a) * this.shieldRadius;
            orb.y = this.y + Math.sin(a) * this.shieldRadius;

            const player = this.scene.player;
            if (!player) return;

            // 🔥 Shield collision touch damage
            if (Phaser.Math.Distance.Between(orb.x, orb.y, player.x, player.y) < 20) {
                player.takeDamage?.(1);
            }
        });
    }

    // ======================================================
    // ATTACK PATTERNS
    // ======================================================
    shootBurst() {
        const player = this.scene.player;
        if (!player) return;

        const base = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
        const spread = [-0.3, -0.15, 0, 0.15, 0.3];

        spread.forEach(off => this.spawnBullet(base + off, 230));
        this.playShootSFX();
    }

    shootFan() {
        const player = this.scene.player;
        if (!player) return;

        const base = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
        const spread = [-0.5, -0.25, 0, 0.25, 0.5];

        spread.forEach(off => this.spawnBullet(base + off, 170));
        this.playShootSFX();
    }

    spawnBullet(angle, speed) {
        const b = this.scene.enemyBullets?.create(this.x, this.y, "enemyBullet");
        if (!b) return;

        b.body.allowGravity = false;
        b.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed);
    }

    playShootSFX() {
        if (this.scene.sound.get("EnemyBullet")) {
            this.scene.sound.play("EnemyBullet", { volume: 0.9 });
        }
    }

    // ======================================================
    // BOSS DEATH
    // ======================================================
    takeDamage(amount = 1) {
        this.health -= amount;
        if(this.health <= 0) this.killBoss();
    }

    killBoss() {
        if (this.fireTimer) this.fireTimer.remove();
        this.shieldBullets.forEach(o => o.destroy());
        this.destroy();
    }
}
