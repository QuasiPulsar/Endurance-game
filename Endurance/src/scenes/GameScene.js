import Player from '../characters/Player.js';
import Zombie from '../characters/Zombie.js';
import Eye_Burst from '../characters/burstEye.js';
import Eye_Fan from '../characters/fanEye.js';
import Eye_Dodge from '../characters/dodgeEye.js';
import Boss from '../characters/hybridEye.js';

export default class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });

        // Keep default state in constructor
        this.score = 0;
        this.isPaused = false;
        this.spawnRate = 2000;
    }

    preload() {
        // Sprites
        this.load.image('player', 'assets/Character/PlayerCharacter.png');
        this.load.image('playerBullet', 'assets/Enemy/NewBullet.png');
        this.load.image('zombie', 'assets/Enemy/Zombie.png');
        this.load.image('enemyBullet', 'assets/Enemy/NewEnemyBullet.png');
        this.load.image('eyeBurst', 'assets/Enemy/Eye.png');
        this.load.image('eyeDodge', 'assets/Enemy/dodge.png');
        this.load.image('eyeFan', 'assets/Enemy/shotgun.png');

        this.load.image('bgImage', 'assets/Background/space.png');

        // Audio
        this.load.audio('Game', 'assets/audio/Game.ogg');
        this.load.audio('BossMusic', 'assets/audio/BossMusic.ogg');
        this.load.audio('Pause', 'assets/audio/Pause.ogg');
        this.load.audio('EnemyBullet', 'assets/audio/EnemyBullet.ogg');
        this.load.audio('PlayerBullet', 'assets/audio/PlayerBullet.ogg');
    }

    create() {
        console.log("GAME SCENE STARTED");

        // Reset state variables
        this.score = 0;
        this.isPaused = false;
        this.spawnTimer = 0;

        // Background
        this.add.image(400, 300, 'bgImage').setDepth(-1);

        // Audio
        const bgVolume = this.registry.get('bgVolume') ?? 0.5;
        this.bgMusic = this.sound.add('Game', { loop: true, volume: bgVolume });
        this.bgMusic.play();

        //this.pauseSound = this.sound.add('Pause', { volume: 0.7 });

        // Player
        this.player = new Player(this, 400, 300);

        // UI
        this.playerHealthBarBG = this.add.rectangle(100, 20, 200, 20, 0x000000).setOrigin(0, 0.5);
        this.playerHealthBarFG = this.add.rectangle(102, 20, 196, 16, 0x00ff00).setOrigin(0, 0.5);
        this.scoreText = this.add.text(650, 20, `Score: ${this.score}`, { fontSize: '20px', color: '#fff' }).setOrigin(0.5);

        // Groups
        this.enemies = this.physics.add.group();
        this.bullets = this.player.bullets;
        this.enemyBullets = this.physics.add.group();

        // Input
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keys = this.input.keyboard.addKeys('W,A,S,D');
        this.pauseKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

        this.input.on("pointerdown", p => { this.manualFire = true; this.pointer = p });
        this.input.on("pointerup", () => this.manualFire = false);

        // Collisions
        this.physics.add.overlap(this.player, this.enemies, this.playerHitByEnemy, null, this);
        this.physics.add.collider(this.bullets, this.enemies, this.bulletHitsEnemy, null, this);
        this.physics.add.collider(this.player, this.enemyBullets, this.bulletHitsPlayer, null, this);
    }

    update(time) {
        if (!this.player) return;

        // Pause system
        if (Phaser.Input.Keyboard.JustDown(this.pauseKey)) {
            this.pauseGame();
            return;
        }
        if (this.isPaused) return;

        // Player actions
        this.player.move(this.cursors, this.keys);
        if (this.manualFire && this.pointer) this.player.shoot(this.pointer);

        // Update enemies
        this.enemies.getChildren().forEach(e => e.update(time));

        // Spawn enemies
        if (time > this.spawnTimer + this.spawnRate) {
            this.spawnEnemy();
            this.spawnTimer = time;
        }
    }

    spawnEnemy() {
        const roll = Phaser.Math.Between(1, 100);
        let type = roll <= 45 ? Zombie : roll <= 70 ? Eye_Burst : roll <= 90 ? Eye_Dodge : Eye_Fan;
        const e = new type(this, Phaser.Math.Between(50, 750), Phaser.Math.Between(50, 550));
        this.enemies.add(e);
    }

    bulletHitsEnemy(bullet, enemy) {
        enemy.takeDamage(1);
        bullet.destroy();

        if (enemy.health <= 0) {
            this.score += 10;
            this.scoreText.setText(`Score: ${this.score}`);
            enemy.destroy();
        }
    }

    bulletHitsPlayer(player, bullet) {
        player.takeDamage(1);
        bullet.destroy();
        this.updateHealthBar();
    }

    playerHitByEnemy(player, enemy) {
        player.takeDamage(enemy.damage || 1);
        this.updateHealthBar();
    }

    updateHealthBar() {
        if (this.player && this.playerHealthBarFG) {
            this.playerHealthBarFG.width = 196 * (this.player.health / this.player.maxHealth);
        }
    }

    pauseGame() {
    if (this.isPaused) return;

    this.isPaused = true;
    this.physics.world.pause();

    // Pause the game music
    if (this.bgMusic?.isPlaying) this.bgMusic.pause();

    // Launch pause scene
    this.scene.launch('PauseScene', { parent: this });
}

resumeGame() {
    this.isPaused = false;
    this.physics.world.resume();

    // Resume the same bgMusic instance
    if (this.bgMusic) this.bgMusic.resume();
}

endGame() {
    // Stop all music
    this.bgMusic?.stop();
    this.bossMusic?.stop();

    this.scene.start('GameOverScene', { score: this.score });
}

}
