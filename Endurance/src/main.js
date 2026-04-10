// ─────────────────────────────────────────────
// CHARACTER IMPORTS
// ─────────────────────────────────────────────
import Player from './characters/Player.js';
import Zombie from './characters/Zombie.js'; // base zombie enemy class
import Eye from './characters/Eye.js'; // Base eye enemy class

//special enemies
import EyeBurst from './characters/burstEye.js';
import EyeDodge from './characters/dodgeEye.js';
import EyeFan from './characters/fanEye.js';
import EyeHybrid from './characters/hybridEye.js';

// ─────────────────────────────────────────────
// SCENES
// ─────────────────────────────────────────────
import MenuScene from './scenes/MenuScene.js';
import GameScene from './scenes/GameScene.js';
import PauseScene from './scenes/PauseScene.js';
import GameOverScene from './scenes/GameOverScene.js';
import SettingScene from './scenes/SettingScene.js';
import Leaderboard from './scenes/LeaderboardScene.js'; // you imported it but didn't add it to config

// ─────────────────────────────────────────────
// PHASER GAME CONFIG
// ─────────────────────────────────────────────
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    physics: {
        default: 'arcade',
        arcade: { debug: false }
    },

    // 🔥 You forgot Leaderboard scene
    scene: [
        MenuScene,
        GameScene,
        PauseScene,
        GameOverScene,
        SettingScene,
        Leaderboard     // ← THIS SCENE WAS IMPORTED BUT NEVER USED
    ],

    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

new Phaser.Game(config);

