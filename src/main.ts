import Phaser from 'phaser';
import { GAME } from './core/config';
import { BootScene } from './scenes/BootScene';
import { PreloadScene } from './scenes/PreloadScene';
import { PlayScene } from './scenes/PlayScene';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  backgroundColor: '#0b0f14',
  parent: 'game-container',
  pixelArt: true,
  width: GAME.virtual.w,
  height: GAME.virtual.h,
  physics: {
    default: 'arcade',
    arcade: {
      debug: false,
      gravity: { y: 0 },
    },
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: GAME.virtual.w,
    height: GAME.virtual.h,
  },
  scene: [BootScene, PreloadScene, PlayScene],
};

// eslint-disable-next-line no-new
new Phaser.Game(config);

