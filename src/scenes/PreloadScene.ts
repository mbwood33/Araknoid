import Phaser from 'phaser';
import { GAME } from '../core/config';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super('Preload');
  }

  preload() {
    // Generate simple textures procedurally so we don't depend on external assets yet.
    this.generateTextures();
  }

  create() {
    this.scene.start('Play', { level: 1 });
  }

  private generateTextures() {
    const g = this.add.graphics();

    // Paddle texture
    const paddleW = 64;
    const paddleH = 12;
    g.fillStyle(0xffffff, 1);
    g.fillRoundedRect(0, 0, paddleW, paddleH, 4);
    g.generateTexture('paddle', paddleW, paddleH);
    g.clear();

    // Ball texture
    const ballR = 4;
    g.fillStyle(0xd7f9ff, 1);
    g.fillCircle(ballR, ballR, ballR);
    g.generateTexture('ball', ballR * 2, ballR * 2);
    g.clear();

    // Brick textures (two variants for visual variety)
    const bw = 48;
    const bh = 18;
    g.fillStyle(0x6ee7ff, 1);
    g.fillRect(0, 0, bw, bh);
    g.lineStyle(2, 0x1b2630, 1);
    g.strokeRect(1, 1, bw - 2, bh - 2);
    g.generateTexture('brick1', bw, bh);
    g.clear();

    g.fillStyle(0xffc06e, 1);
    g.fillRect(0, 0, bw, bh);
    g.lineStyle(2, 0x301b1b, 1);
    g.strokeRect(1, 1, bw - 2, bh - 2);
    g.generateTexture('brick2', bw, bh);
    g.clear();

    // HUD capsule slot placeholder
    g.fillStyle(0x222a33, 1);
    g.fillRoundedRect(0, 0, 24, 24, 6);
    g.generateTexture('slot', 24, 24);
    g.clear();

    g.destroy();
  }
}

