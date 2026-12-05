export const CONFIG = {
  CANVAS_WIDTH: 1440,
  CANVAS_HEIGHT: 810,
  GROUND_Y: 700,
  TILE_SIZE: 40,

  // Physics
  GRAVITY: 1650,
  MAX_FALL_SPEED: 780,

  // Player
  PLAYER_WIDTH: 38,
  PLAYER_HEIGHT: 54,
  PLAYER_SPEED: 290,
  PLAYER_JUMP_VELOCITY: -640,
  PLAYER_JUMP_CUT: 0.48,
  PLAYER_MAX_LIVES: 3,
  PLAYER_INVULN_TIME: 1.5,

  // Shots
  MAX_PLAYER_BULLETS: 3,
  BULLET_SPEED: 560,
  CHARGE_START_TIME: 0.25,
  CHARGE_READY_TIME: 0.65,
  CHARGE_BULLET_DAMAGE: 3,
  NORMAL_BULLET_DAMAGE: 1,

  // UI & Learning
  HINT_DISPLAY_SECONDS: 4.5,
  FLOATING_TEXT_SECONDS: 1.35,

  // Scores
  SCORE_COIN: 100,
  SCORE_ENEMY: 200,
  SCORE_MISSION: 500,
  SCORE_BOSS: 1500,
  SCORE_STAGE_CLEAR: 1000,
};

export const DIFFICULTY_MODES = {
  easy: {
    id: 'easy',
    label: 'Easy',
    enemyHpMult: 1.0,
    bossHpMult: 1.0,
    enemySpeedMult: 0.95,
    bulletSpeedMult: 0.9,
    timeMult: 1.15,
    clearCoinBonus: 3,
  },
  normal: {
    id: 'normal',
    label: 'Normal',
    enemyHpMult: 1.4,
    bossHpMult: 1.35,
    enemySpeedMult: 1.08,
    bulletSpeedMult: 1.05,
    timeMult: 1.0,
    clearCoinBonus: 5,
  },
  hard: {
    id: 'hard',
    label: 'Hard',
    enemyHpMult: 2.0,
    bossHpMult: 1.85,
    enemySpeedMult: 1.22,
    bulletSpeedMult: 1.22,
    timeMult: 0.85,
    clearCoinBonus: 8,
  },
};

export const WORLD_ORDER = [
  'forest',
  'desert',
  'snow',
  'robot',
  'ocean',
  'volcano',
  'sky',
  'candy',
  'space',
  'castle',
  'dino',
  'ghost',
  'ninja',
  'toy',
  'pirate',
  'crystal',
];

export function getStageScaling(worldId, difficultyId = 'normal') {
  const diff = DIFFICULTY_MODES[difficultyId] || DIFFICULTY_MODES.normal;
  const idx = Math.max(0, WORLD_ORDER.indexOf(worldId));
  return {
    difficulty: diff,
    worldIndex: idx,
    enemyHpMult: (1 + idx * 0.16) * diff.enemyHpMult,
    bossHpMult: (1 + idx * 0.22) * diff.bossHpMult,
    enemySpeedMult: (1 + idx * 0.03) * diff.enemySpeedMult,
    bulletSpeedMult: (1 + idx * 0.025) * diff.bulletSpeedMult,
    timeMult: diff.timeMult,
  };
}

export const PRAISE_PHRASES = ['Great!', 'Awesome!', 'Well done!'];
export const ENCOURAGE_PHRASES = ['Try again!', 'You can do it!'];
