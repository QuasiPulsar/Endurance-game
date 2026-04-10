export default class Leaderboard extends Phaser.Scene {
    constructor() { super('Leaderboard'); }

    create() {
        this.add.rectangle(400, 300, 800, 600, 0x222222);
        this.add.text(400, 100, 'LEADERBOARD', { fontSize: '48px', fill: '#fff' }).setOrigin(0.5);

        // Placeholder scores
       /*const scores = [
            { name: 'AAA', score: 120 },
            { name: 'BBB', score: 90 },
            { name: 'CCC', score: 60 },
        ];*/


        const scores = JSON.parse(localStorage.getItem('leaderboard')) || [];


        scores.forEach((entry, i) => {
    this.add.text(400, 200 + i * 50,
        `${i + 1}. ${entry.name} - ${entry.score}`,
        { fontSize: '32px', fill: '#00ff00' }
    ).setOrigin(0.5);
});

        const backBtn = this.add.text(400, 500, 'Back', { fontSize: '32px', fill: '#0f0' }).setOrigin(0.5).setInteractive();
        backBtn.on('pointerdown', () => this.scene.start('MenuScene'));
    }
}


//gpt when I asked for Game Over scene be like