export default class SettingScene extends Phaser.Scene {
    constructor() {
        super({ key: 'SettingScene' });
    }

    create() {

        // Load previous values (default = 1)
        this.bgVolume = this.registry.get('bgVolume') ?? 1;
        this.sfxVolume = this.registry.get('sfxVolume') ?? 1;

        this.add.text(400, 80, "Settings", {
            fontSize: '48px',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // BGM Volume Slider
        this.add.text(240, 180, "BGM Volume", { fontSize: '26px', color: "#fff" });
        this.createSlider(400, 230, this.bgVolume, (value) => {
            this.bgVolume = value;
            this.registry.set('bgVolume', value); 

            const menu = this.sound.get('menuMusic');
            const pause = this.sound.get('Pause');   // detect pause scene music if active

            if (menu) menu.setVolume(value);
            if (pause) pause.setVolume(value);       // realtime update Pause.ogg

        });

        // SFX Volume Slider
        this.add.text(240, 330, "SFX Volume", { fontSize: '26px', color: "#fff" });
        this.createSlider(400, 380, this.sfxVolume, (value) => {
            this.sfxVolume = value;
            this.registry.set('sfxVolume', value);
        });
        // BACK BUTTON
        this.createButton(400, 470, "Back", () => {
            this.scene.start('MenuScene');
        });
    }
    // SLIDER WITHOUT IMAGES (PURE PHASER GRAPHICS)
    createSlider(x, y, value, onMove) {
        const width = 220;
        
        // Bar (line)
        let bar = this.add.graphics();
        bar.lineStyle(6, 0xffffff);
        bar.beginPath();
        bar.moveTo(x - width / 2, y);
        bar.lineTo(x + width / 2, y);
        bar.strokePath();

        // Handle (small circle)
        let handle = this.add.circle(
            x - width/2 + width * value,
            y,
            10,
            0xffcc00
        ).setInteractive({ draggable: true });

        this.input.setDraggable(handle);

        handle.on('drag', (pointer, dragX) => {
            dragX = Phaser.Math.Clamp(dragX, x - width/2, x + width/2);
            handle.x = dragX;

            let newValue = (dragX - (x - width/2)) / width;
            onMove(newValue);
        });
    }

    // REUSABLE BUTTON
    createButton(x, y, text, callback) {
        const label = this.add.text(x, y, text, {
            fontSize: "32px",
            color: "#fff"
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        label.on('pointerover', ()=> label.setColor("#ffcc00"));
        label.on('pointerout', ()=> label.setColor("#fff"));
        label.on('pointerdown', callback);

        return label;
    }
}
