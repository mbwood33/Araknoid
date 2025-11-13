import Phaser from 'phaser';
import { GAME } from '../core/config';

type Brick = Phaser.Types.Physics.Arcade.SpriteWithStaticBody;

export class PlayScene extends Phaser.Scene {
  private paddle!: Phaser.Physics.Arcade.Image;
  private ball!: Phaser.Physics.Arcade.Image;
  private bricks!: Phaser.Physics.Arcade.StaticGroup;

  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: { A: Phaser.Input.Keyboard.Key; D: Phaser.Input.Keyboard.Key; SPACE: Phaser.Input.Keyboard.Key };
  private launched = false;
  private lives = 3;
  private score = 0;
  private level = 1;

  private hud!: { score: Phaser.GameObjects.Text; lives: Phaser.GameObjects.Text; level: Phaser.GameObjects.Text };

  private lastPointerMove = 0;

  constructor() {
    super('Play');
  }

  create(data: { level?: number } = {}) {
    if (data.level) this.level = data.level;

    // World bounds (disable bottom collision to detect "fall").
    this.physics.world.setBounds(0, 0, GAME.virtual.w, GAME.virtual.h, true, true, true, false);

    // Paddle
    this.paddle = this.physics.add.image(GAME.virtual.w / 2, GAME.virtual.h - 36, 'paddle');
    this.paddle.setImmovable(true);
    this.paddle.setCollideWorldBounds(true);

    // Ball
    this.ball = this.physics.add.image(this.paddle.x, this.paddle.y - 16, 'ball');
    this.ball.setCollideWorldBounds(true);
    this.ball.setBounce(1, 1);
    this.ball.body.onWorldBounds = true;
    this.physics.world.on('worldbounds', (body: Phaser.Physics.Arcade.Body) => {
      if (body.gameObject === this.ball) {
        // If fell below screen (we disabled bottom collision), deduct a life
        if (this.ball.y > GAME.virtual.h - 2) {
          this.loseLife();
        } else {
          // Nudge to avoid near-horizontal boredom
          this.nudgeHorizontal();
        }
      }
    });

    // Bricks
    this.bricks = this.physics.add.staticGroup();
    this.buildSimpleLevel();

    // Colliders
    this.physics.add.collider(this.ball, this.paddle, this.onBallHitPaddle as any, undefined, this);
    this.physics.add.collider(this.ball, this.bricks, this.onBallHitBrick as any, undefined, this);

    // Input
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keys = this.input.keyboard!.addKeys('A,D,SPACE') as any;
    this.input.on('pointermove', () => (this.lastPointerMove = this.time.now));

    // HUD
    this.hud = {
      score: this.add.text(8, 6, 'Score: 0', { color: '#c8e1ff', fontFamily: 'monospace', fontSize: '12px' }),
      lives: this.add.text(160, 6, 'Lives: 3', { color: '#c8e1ff', fontFamily: 'monospace', fontSize: '12px' }),
      level: this.add.text(280, 6, `Level: ${this.level}`, { color: '#c8e1ff', fontFamily: 'monospace', fontSize: '12px' }),
    };

    // Start with ball attached to paddle
    this.resetBall();
  }

  update(_time: number, delta: number) {
    this.updateInput(delta);

    // Lose life if ball falls below the screen
    if (this.launched && this.ball.y - this.ball.displayHeight / 2 > GAME.virtual.h) {
      this.loseLife();
    }

    if (!this.launched) {
      // Keep ball on the paddle before launch
      this.ball.x = this.paddle.x;
      this.ball.y = this.paddle.y - 16;

      if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE)) {
        this.launchBall();
      }
    }
  }

  private updateInput(delta: number) {
    const dt = delta / 1000;
    const speed = GAME.paddle.speed;

    // Keyboard intent
    let intent = 0;
    if (this.cursors.left?.isDown || this.keys.A.isDown) intent -= 1;
    if (this.cursors.right?.isDown || this.keys.D.isDown) intent += 1;

    if (intent !== 0) {
      this.paddle.x += intent * speed * dt;
    }

    // Pointer smoothing when active recently
    if (this.time.now - this.lastPointerMove < 250) {
      const px = Phaser.Math.Clamp(this.input.activePointer.x, 0, GAME.virtual.w);
      this.paddle.x = Phaser.Math.Linear(this.paddle.x, px, 0.35);
    }

    // Clamp paddle position within bounds
    const halfW = this.paddle.displayWidth / 2;
    this.paddle.x = Phaser.Math.Clamp(this.paddle.x, halfW, GAME.virtual.w - halfW);
  }

  private launchBall() {
    if (this.launched) return;
    this.launched = true;

    const base = GAME.physics.ballBaseSpeed;
    // Launch at ~60 degrees up-left or up-right based on last movement
    const dir = (this.cursors.left?.isDown || this.keys.A.isDown) ? -1 : 1;
    const angle = Phaser.Math.DegToRad(60) * dir;
    const vx = Math.cos(angle) * base;
    const vy = -Math.sin(angle) * base;
    this.ball.setVelocity(vx, vy);
  }

  private resetBall() {
    this.launched = false;
    this.ball.setVelocity(0, 0);
    this.ball.setPosition(this.paddle.x, this.paddle.y - 16);
  }

  private loseLife() {
    this.lives -= 1;
    this.updateHud();
    if (this.lives <= 0) {
      this.gameOver();
      return;
    }
    this.resetBall();
  }

  private gameOver() {
    this.scene.pause();
    const t = this.add.text(GAME.virtual.w / 2, GAME.virtual.h / 2, 'Game Over\nSPACE to restart', {
      color: '#ffb4b4',
      fontFamily: 'monospace',
      fontSize: '16px',
      align: 'center',
    }).setOrigin(0.5);

    const onRestart = () => {
      t.destroy();
      this.input.keyboard!.off('keydown-SPACE', onRestart);
      this.lives = 3;
      this.score = 0;
      this.level = 1;
      this.scene.restart({ level: 1 });
    };
    this.input.keyboard!.once('keydown-SPACE', onRestart);
  }

  private onBallHitPaddle() {
    // Compute reflection with controllable english based on hit position
    const half = this.paddle.displayWidth / 2;
    const relative = Phaser.Math.Clamp((this.ball.x - this.paddle.x) / half, -1, 1);
    const maxA = Phaser.Math.DegToRad(GAME.physics.spinMaxDeg);
    const addA = relative * maxA;
    const newA = -Math.PI / 2 + addA; // up is -90 deg

    const body = this.ball.body as Phaser.Physics.Arcade.Body;
    const speed = Phaser.Math.Clamp(body.speed * 1.01, GAME.physics.ballBaseSpeed, GAME.physics.ballMaxSpeed);
    const vx = Math.cos(newA) * speed;
    const vy = Math.sin(newA) * speed;
    this.ball.setVelocity(vx, vy);
    this.nudgeHorizontal();
  }

  private onBallHitBrick(_ball: Phaser.GameObjects.GameObject, brickGO: Phaser.GameObjects.GameObject) {
    const brick = brickGO as unknown as Brick;
    brick.disableBody(true, true);
    this.score += 50;
    this.updateHud();

    if (this.bricks.countActive(true) === 0) {
      // Level cleared
      this.level += 1;
      this.scene.restart({ level: this.level });
    }
  }

  private updateHud() {
    this.hud.score.setText(`Score: ${this.score}`);
    this.hud.lives.setText(`Lives: ${this.lives}`);
    this.hud.level.setText(`Level: ${this.level}`);
  }

  private nudgeHorizontal() {
    const body = this.ball.body as Phaser.Physics.Arcade.Body;
    const minVX = 60;
    if (Math.abs(body.velocity.x) < minVX) {
      const sign = body.velocity.x >= 0 ? 1 : -1;
      body.setVelocityX(sign * minVX);
    }
  }

  private buildSimpleLevel() {
    const cols = 10;
    const rows = 6;
    const marginTop = 60;
    const gapX = 6;
    const gapY = 4;

    const brickW = 48;
    const brickH = 18;

    const totalW = cols * brickW + (cols - 1) * gapX;
    const startX = (GAME.virtual.w - totalW) / 2 + brickW / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = startX + c * (brickW + gapX);
        const y = marginTop + r * (brickH + gapY);
        const tex = r % 2 === 0 ? 'brick1' : 'brick2';
        const b = this.bricks.create(x, y, tex) as unknown as Brick;
        // @ts-ignore - setOrigin exists on sprite-like objects
        (b as any).setOrigin?.(0.5, 0.5);
        b.refreshBody();
      }
    }
  }
}
