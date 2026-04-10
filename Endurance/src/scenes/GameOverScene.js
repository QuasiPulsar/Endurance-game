// src/scenes/GameOverScene.js
export default class GameOverScene extends Phaser.Scene {
    constructor() {
        super("GameOverScene");
    }

    preload() {
    this.load.audio('gameOverBgm', 'assets/audio/GameOver.ogg'); // or any other file
}
    saveScore(name, score) {
        let scores = JSON.parse(localStorage.getItem('leaderboard')) || [];

        scores.push({ name, score });

        scores.sort((a, b) => b.score - a.score);
        scores = scores.slice(0, 10);

        localStorage.setItem('leaderboard', JSON.stringify(scores));
    }
    create(data) {
        const { width, height } = this.sys.game.config;

        // Fade in effect
        this.cameras.main.fadeIn(500, 0, 0, 0);

        // Stop any previous music safely
        if (this.gameOverMusic) {
            this.gameOverMusic.stop();
            this.gameOverMusic.destroy();
        }

        // Play Game Over music
        const volumes = this.registry.get('volumes') || { gameOverBgm: 1 };
        this.gameOverMusic = this.sound.add("gameOverBgm", { volume: volumes.gameOverBgm, loop: true });
        this.gameOverMusic.play();

        // Background overlay
        this.add.rectangle(width / 2, height / 2, 800, 600, 0x000000, 0.7);

        // Game Over title
        this.add.text(width / 2, 200, "GAME OVER", { fontSize: "48px", color: "#FF0000", fontFamily: "Arial" }).setOrigin(0.5);

        // Display score
        const score = data.score || 0;
        const name = prompt("Enter your name:") || "Player";
        this.saveScore(name, score);    
        this.add.text(width / 2, 260, `Score: ${score}`, { fontSize: "32px", color: "#ffffff", fontFamily: "Arial" }).setOrigin(0.5);

        // Restart button
        const restartBtn = this.add.text(width / 2, 350, "Restart", { fontSize: "32px", color: "#ffffff", backgroundColor: "#333", padding: { x: 20, y: 10 }, fontFamily: "Arial" })
            .setOrigin(0.5)
            .setInteractive();

        restartBtn.on("pointerover", () => restartBtn.setStyle({ backgroundColor: "#555" }));
        restartBtn.on("pointerout", () => restartBtn.setStyle({ backgroundColor: "#333" }));
        restartBtn.on("pointerdown", () => {
            if (this.gameOverMusic) { this.gameOverMusic.stop(); this.gameOverMusic.destroy(); }
            this.scene.start("GameScene");
        });

        // Menu button
        const menuBtn = this.add.text(width / 2, 420, "Menu", { fontSize: "32px", color: "#ffffff", backgroundColor: "#333", padding: { x: 30, y: 10 }, fontFamily: "Arial" })
            .setOrigin(0.5)
            .setInteractive();

        menuBtn.on("pointerover", () => menuBtn.setStyle({ backgroundColor: "#555" }));
        menuBtn.on("pointerout", () => menuBtn.setStyle({ backgroundColor: "#333" }));
        menuBtn.on("pointerdown", () => {
            if (this.gameOverMusic) { this.gameOverMusic.stop(); this.gameOverMusic.destroy(); }
            this.scene.start("MenuScene");
        });
    }
}
