export const GAME = {
  virtual: { w: 640, h: 360 },
  physics: {
    ballBaseSpeed: 250,
    ballMaxSpeed: 540,
    spinMaxDeg: 30, // english cap applied to reflection
  },
  paddle: { width: 64, min: 40, max: 128, speed: 420 },
  rngSeed: 1337,
} as const;

export type GameConfig = typeof GAME;

