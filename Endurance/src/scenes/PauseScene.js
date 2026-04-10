export default class PauseScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PauseScene' });
    }

    init(data) {
        this.parentScene = data.parent;
        if (this.parentScene.isPaused) return;
        this.parentScene.isPaused = true;
    }

    create() {
        const w = this.scale.width;
        const h = this.scale.height;

        // Load saved settings
        let bgVol  = this.registry.get('bgVolume') ?? 1;
        let sfxVol = this.registry.get('sfxVolume') ?? 1;

        //PauseMusic
        this.pauseMusic = this.sound.add('Pause', { loop:true, volume:bgVol });
        this.pauseMusic.play();

        this.add.rectangle(w/2, h/2, w, h, 0x000000, 0.55);
        this.add.text(w/2, h/2 - 160, "PAUSED", {
            fontSize:'48px', color:'#fff', fontStyle:'bold'
        }).setOrigin(0.5);

        this.add.text(w/2, h/2 - 110, "Audio Settings",
        { fontSize:"26px", color:"#ffdd55" }).setOrigin(0.5);


        //BGM volume
        this.add.text(w/2 - 150, h/2 - 60, "BGM", { fontSize:"22px", color:"#fff" });
        this.createSlider(w/2 + 20, h/2 - 50, bgVol, (value)=>{
            this.registry.set('bgVolume', value);

            // Update all BGM currently active
            this.sound.sounds.forEach(s=>{
                if(s.key === 'Game' || s.key === 'Pause' || s.key === 'menuMusic' || s.key === 'BossMusic')
                    s.setVolume(value);
            });
        });

        //SFX
        this.add.text(w/2 - 150, h/2 + 5, "SFX", { fontSize:"22px", color:"#fff" });
        this.createSlider(w/2 + 20, h/2 + 15, sfxVol, (value)=>{
            this.registry.set('sfxVolume', value);
        });

        //Buttons
        const resumeBtn  = this.makeButton(w/2, h/2 + 90,  "RESUME", () =>{
            this.pauseMusic.stop();
            this.parentScene.resumeGame();
            this.scene.stop();
        });

        const restartBtn = this.makeButton(w/2, h/2 + 145, "RESTART",()=>{
            this.pauseMusic.stop();

            // FULL clean reset — new GameScene instance
            this.parentScene.scene.stop();
            this.scene.stop();
            this.scene.start("GameScene");
        });

        const exitBtn    = this.makeButton(w/2, h/2 + 200, "EXIT", ()=>{
            this.pauseMusic.stop();
            this.parentScene.bgMusic?.stop();
            this.parentScene.bossMusic?.stop();

            this.parentScene.scene.stop();
            this.scene.stop();
            this.scene.start("MenuScene");
        });
    }



    //═══════════════════════════════════════════════
    // MINI SLIDER (SMALLER VERSION OF SETTINGS MENU)
    //═══════════════════════════════════════════════
    createSlider(x, y, value, onMove){
        const W = 200;

        let bar = this.add.graphics();
        bar.lineStyle(5, 0xffffff);
        bar.lineBetween(x - W/2, y, x + W/2, y);

        let knob = this.add.circle(
            x - W/2 + value*W, y, 10, 0xffcc00
        ).setInteractive({ draggable:true });

        this.input.setDraggable(knob);

        knob.on('drag', (_, dragX)=>{
            dragX = Phaser.Math.Clamp(dragX, x-W/2, x+W/2);
            knob.x = dragX;
            onMove((dragX - (x-W/2)) / W);
        });
    }


    //═══════════════════════════════════════════════
    // BUTTON MAKER (Reusable)
    //═══════════════════════════════════════════════
    makeButton(x,y,text,callback){
        let btn = this.add.text(x,y,text,{fontSize:'30px',color:'#fff'})
            .setOrigin(0.5)
            .setInteractive({useHandCursor:true});

        btn.on("pointerover", ()=>btn.setColor("#ffdd33"));
        btn.on("pointerout",  ()=>btn.setColor("#ffffff"));
        btn.on("pointerdown", callback);

        return btn;
    }

    shutdown(){
        this.pauseMusic?.stop();
    }
}
