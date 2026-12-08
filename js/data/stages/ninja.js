import { CONFIG } from '../../config.js';

const G = CONFIG.GROUND_Y;

export const NINJA_STAGES = {
  'ninja-1': {
    id: 'ninja-1',
    name: 'Ninja 1: Bamboo Path',
    world: 'ninja',
    width: 3100,
    startX: 60,
    objects: [
      // Area 1: Jump and shoot 3 times!
      { id: 'ni1_c1', type: 'coin', x: 260, y: G - 96, w: 24, h: 24 },
      { id: 'ni1_c2', type: 'coin', x: 390, y: G - 118, w: 24, h: 24 },
      { id: 'ni1_gate1', type: 'gate', x: 660, y: G - 130, w: 34, h: 130, open: false },

      // Area 2: Spell RUN!
      { id: 'ni1_lr', type: 'letter_target', letter: 'R', resetOnFail: true, x: 960, y: G - 62, w: 44, h: 44 },
      { id: 'ni1_lu', type: 'letter_target', letter: 'U', resetOnFail: true, x: 1120, y: G - 122, w: 44, h: 44 },
      { id: 'ni1_ln', type: 'letter_target', letter: 'N', resetOnFail: true, x: 1280, y: G - 62, w: 44, h: 44 },
      { id: 'ni1_gate2', type: 'gate', x: 1520, y: G - 130, w: 34, h: 130, open: false },

      // Area 3: Shoot 2 robots!
      { id: 'ni1_box', type: 'box', x: 1760, y: G - 48, w: 48, h: 48 },
      { id: 'ni1_gate3', type: 'gate', x: 2440, y: G - 130, w: 34, h: 130, open: false },

      // Goal
      { id: 'ni1_c3', type: 'coin', x: 2660, y: G - 76, w: 24, h: 24 },
      { id: 'ni1_goal', type: 'goal', x: 2900, y: G - 120, w: 56, h: 120 },
    ],
    enemies: [
      { id: 'ni1_r1', type: 'robot', word: 'Robot', x: 2020, y: G - 24, patrolRange: 80, hp: 2 },
      { id: 'ni1_r2', type: 'robot', word: 'Robot', x: 2260, y: G - 24, patrolRange: 80, hp: 2 },
      { id: 'ni1_nj1', type: 'ninja_bot', word: 'Shadow Ninja', x: 780, y: G - 32, patrolRange: 95, hp: 2, shootInterval: 2.0 },
    ],
    missions: [
      {
        id: 'mni1_jshoot',
        triggerX: 40,
        checkpointX: 60,
        type: 'jump_shoot',
        targetCount: 3,
        text: 'Jump and shoot 3 times!',
        jp: 'ジャンプしながら3回撃とう！',
        timeLimit: 25,
        gateId: 'ni1_gate1',
      },
      {
        id: 'mni1_run',
        triggerX: 710,
        checkpointX: 730,
        type: 'sequence',
        subType: 'shoot_letters',
        steps: ['R', 'U', 'N'],
        text: 'Spell RUN!',
        spokenText: 'Spell run! R, U, N!',
        jp: 'R → U → N の順番に撃って RUN を作ろう！',
        timeLimit: 30,
        gateId: 'ni1_gate2',
      },
      {
        id: 'mni1_rob',
        triggerX: 1570,
        checkpointX: 1590,
        type: 'defeat_enemy_type',
        targetType: 'robot',
        targetCount: 2,
        text: 'Shoot 2 robots!',
        jp: 'ロボットを2たい倒そう！',
        timeLimit: 30,
        gateId: 'ni1_gate3',
      },
    ],
  },

  'ninja-2': {
    id: 'ninja-2',
    name: 'Ninja 2: Sakura Roofs',
    world: 'ninja',
    width: 3100,
    startX: 60,
    objects: [
      // Area 1: Shoot the flower! (Picture-word matching)
      { id: 'ni2_w1', type: 'word_target', word: 'leaf', icon: '🍃', x: 280, y: G - 62, w: 48, h: 48 },
      { id: 'ni2_w2', type: 'word_target', word: 'flower', icon: '🌸', x: 440, y: G - 124, w: 48, h: 48 },
      { id: 'ni2_w3', type: 'word_target', word: 'tree', icon: '🌲', x: 600, y: G - 62, w: 48, h: 48 },
      { id: 'ni2_gate1', type: 'gate', x: 820, y: G - 130, w: 34, h: 130, open: false },

      // Area 2: Don't move!
      { id: 'ni2_c1', type: 'coin', x: 1060, y: G - 56, w: 24, h: 24 },
      { id: 'ni2_gate2', type: 'gate', x: 1380, y: G - 130, w: 34, h: 130, open: false },

      // Area 3: What is 5 + 4?
      { id: 'ni2_n7', type: 'number_target', num: 7, x: 1740, y: G - 62, w: 44, h: 44 },
      { id: 'ni2_n8', type: 'number_target', num: 8, x: 1920, y: G - 122, w: 44, h: 44 },
      { id: 'ni2_n9', type: 'number_target', num: 9, x: 2100, y: G - 62, w: 44, h: 44 },
      { id: 'ni2_gate3', type: 'gate', x: 2380, y: G - 130, w: 34, h: 130, open: false },

      // Goal
      { id: 'ni2_c2', type: 'coin', x: 2620, y: G - 76, w: 24, h: 24 },
      { id: 'ni2_goal', type: 'goal', x: 2900, y: G - 120, w: 56, h: 120 },
    ],
    enemies: [
      { id: 'ni2_b1', type: 'bat', word: 'Bat', x: 2620, y: G - 150, patrolRange: 85, hp: 1 },
      { id: 'ni2_nj1', type: 'ninja_bot', word: 'Red Ninja', x: 1120, y: G - 32, patrolRange: 95, hp: 2, shootInterval: 1.9 },
    ],
    missions: [
      {
        id: 'mni2_flower',
        triggerX: 40,
        checkpointX: 60,
        type: 'shoot_word_target',
        targetWord: 'flower',
        text: 'Shoot the flower!',
        jp: '花（🌸）の的を撃とう！',
        timeLimit: 25,
        gateId: 'ni2_gate1',
      },
      {
        id: 'mni2_freeze',
        triggerX: 870,
        checkpointX: 890,
        type: 'dont_move',
        holdSeconds: 3,
        text: "Don't move!",
        jp: '3びょう間じっと止まろう！',
        timeLimit: 20,
        gateId: 'ni2_gate2',
      },
      {
        id: 'mni2_math',
        triggerX: 1430,
        checkpointX: 1450,
        type: 'shoot_number',
        targetNum: 9,
        text: 'What is 5 + 4?',
        spokenText: 'What is five plus four?',
        jp: '5 たす 4 はいくつ？ 正しい数字を撃とう！',
        timeLimit: 25,
        gateId: 'ni2_gate3',
      },
    ],
  },

  'ninja-2b': {
    id: 'ninja-2b',
    name: 'Ninja 3: Shogun Keep',
    world: 'ninja',
    width: 3100,
    startX: 60,
    objects: [
      // Area 1: Stop the laser!
      { id: 'ni2b_sw', type: 'switch', color: 'red', label: 'LASER SWITCH', controlsLaserId: 'ni2b_laser', x: 440, y: G - 122, w: 40, h: 40 },
      { id: 'ni2b_laser', type: 'laser', active: true, x: 700, y: G - 160, w: 22, h: 160 },

      // Area 2: Shoot the high bat!
      { id: 'ni2b_tree', type: 'tree', x: 960, y: G - 115, w: 120, h: 26 },
      { id: 'ni2b_gate2', type: 'gate', x: 1580, y: G - 130, w: 34, h: 130, open: false },

      // Area 3: Dodge the shots!
      { id: 'ni2b_box', type: 'box', x: 1840, y: G - 48, w: 48, h: 48 },
      { id: 'ni2b_gate3', type: 'gate', x: 2460, y: G - 130, w: 34, h: 130, open: false },

      // Goal
      { id: 'ni2b_goal', type: 'goal', x: 2900, y: G - 120, w: 56, h: 120 },
    ],
    enemies: [
      { id: 'ni2b_bh', type: 'bat', word: 'High Bat', heightTag: 'high', x: 1280, y: G - 210, patrolRange: 80, hp: 1 },
      { id: 'ni2b_bl', type: 'bat', word: 'Low Bat', heightTag: 'low', x: 1300, y: G - 68, patrolRange: 80, hp: 1 },
      { id: 'ni2b_t1', type: 'turret', word: 'Turret', x: 2300, y: G - 26, hp: 3, shootInterval: 1.5 },
    ],
    missions: [
      {
        id: 'mni2b_laser',
        triggerX: 40,
        checkpointX: 60,
        type: 'shoot_switch',
        targetId: 'ni2b_sw',
        text: 'Stop the laser!',
        jp: 'スイッチを撃ってレーザーを止めよう！',
        timeLimit: 25,
      },
      {
        id: 'mni2b_hbat',
        triggerX: 770,
        checkpointX: 790,
        type: 'defeat_enemy_type',
        targetId: 'ni2b_bh',
        forbiddenIds: ['ni2b_bl'],
        targetCount: 1,
        text: 'Shoot the high bat!',
        jp: '高いところのコウモリを撃とう！（低い方は撃たないで）',
        timeLimit: 30,
        gateId: 'ni2b_gate2',
      },
      {
        id: 'mni2b_dodge',
        triggerX: 1630,
        checkpointX: 1650,
        type: 'dodge_shots',
        holdSeconds: 5,
        text: 'Dodge the shots!',
        jp: '弾に当たらずに5びょうよけよう！',
        timeLimit: 25,
        gateId: 'ni2b_gate3',
      },
    ],
  },

  'ninja-3': {
    id: 'ninja-3',
    name: 'Ninja 4: Shadow Shogun',
    world: 'ninja',
    width: 2200,
    startX: 60,
    isBossStage: true,
    objects: [
      { id: 'ni3_c1', type: 'coin', x: 220, y: G - 54, w: 24, h: 24 },
      { id: 'ni3_c2', type: 'coin', x: 330, y: G - 94, w: 24, h: 24 },
      { id: 'ni3_c3', type: 'coin', x: 440, y: G - 54, w: 24, h: 24 },
      { id: 'ni3_box', type: 'box', x: 560, y: G - 48, w: 48, h: 48 },
    ],
    enemies: [],
    missions: [],
    boss: {
      id: 'shadow_shogun',
      name: 'Shadow Shogun',
      triggerX: 720,
      arenaLeft: 700,
      arenaRight: 2140,
      x: 1840,
      hp: 21,
    },
  },
};
