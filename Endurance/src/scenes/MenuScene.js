//Menu Scene will enclude: Start, Highscore aka leaderboard, Settings (for audio volume), and exit
// src/scenes/MenuScene.js
export default class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    preload() {
        // Load menu background later if needed
        this.load.audio('menuMusic', 'assets/audio/Menu.ogg');

        this.load.image('bgImage', 'assets/Background/space.png');
    }

    create() {
        // Optional background (uncomment if you want. DONT FORGET TO COMMENT THE OTHER ONE)
         //this.add.image(400, 300, 'bgImage').setDepth(-1);

        //scales to screen automatically
         const bg = this.add.image(400, 300, 'bgImage').setDepth(-1);
        bg.setDisplaySize(this.cameras.main.width, this.cameras.main.height);

        // PLAY MENU MUSIC
        if (!this.sound.get('menuMusic')) {

        this.menuMusic = this.sound.add('menuMusic', {
        volume: this.registry.get('bgVolume') ?? 1,
        loop: true
        });
    this.menuMusic.play();

} else {
    // Music already exists → just update volume and reuse it
    this.menuMusic.play({ volume: 0 });
    this.tweens.add({
    targets: this.menuMusic,
    volume: this.registry.get('bgVolume') ?? 1,
    duration: 800
    });
}   

        // GAME TITLE TEXT
        this.add.text(400, 120, 'Endurance', {
            fontFamily: 'Arial',
            fontSize: '50px',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // BUTTONS
        this.createButton(400, 240, "Start Game", () => {
            this.menuMusic.stop();
            this.scene.start('GameScene');
        });

        this.createButton(400, 300, "Leaderboard", () => {
            this.scene.start('Leaderboard');
        });

        this.createButton(400, 360, "Settings", () => {
            this.scene.start('SettingScene');
        });

        this.createButton(400, 420, "Exit Game", () => {
            // Option A (Recommended): Redirect to homepage
            //window.location.href = "https://google.com";

            // Option B: Confirm close (browser may block)
            if(confirm("Are you sure you want to exit?")) window.close();
        });
    }

    // ─────────────────────────────────────────────
    // UNIVERSAL BUTTON UI FUNCTION
    // ─────────────────────────────────────────────
    createButton(x, y, text, callback) {
        const btn = this.add.text(x, y, text, {
            fontFamily: 'Arial',
            fontSize: '32px',
            color: '#ffffff'
        })
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true })
        .on('pointerover', () => btn.setStyle({ color: '#ffcc00' }))
        .on('pointerout',  () => btn.setStyle({ color: '#ffffff' }))
        .on('pointerdown', () => callback());

        return btn;
    }
}
