import { CONFIG } from '../../config.js';

const G = CONFIG.GROUND_Y;

export const TOY_STAGES = {
  'toy-1': {
    id: 'toy-1',
    name: 'Toy 1: Block City',
    world: 'toy',
    width: 3100,
    startX: 60,
    objects: [
      // Area 1: Shoot the bear! (Picture-word matching)
      { id: 'ty1_w1', type: 'word_target', word: 'car', icon: '🚗', x: 280, y: G - 62, w: 48, h: 48 },
      { id: 'ty1_w2', type: 'word_target', word: 'bear', icon: '🧸', x: 440, y: G - 124, w: 48, h: 48 },
      { id: 'ty1_w3', type: 'word_target', word: 'ball', icon: '⚽', x: 600, y: G - 62, w: 48, h: 48 },
      { id: 'ty1_gate1', type: 'gate', x: 820, y: G - 130, w: 34, h: 130, open: false },

      // Area 2: Spell TOY!
      { id: 'ty1_lt', type: 'letter_target', letter: 'T', resetOnFail: true, x: 1060, y: G - 62, w: 44, h: 44 },
      { id: 'ty1_lo', type: 'letter_target', letter: 'O', resetOnFail: true, x: 1220, y: G - 122, w: 44, h: 44 },
      { id: 'ty1_ly', type: 'letter_target', letter: 'Y', resetOnFail: true, x: 1380, y: G - 62, w: 44, h: 44 },
      { id: 'ty1_gate2', type: 'gate', x: 1620, y: G - 130, w: 34, h: 130, open: false },

      // Area 3: Get 5 coins!
      { id: 'ty1_c1', type: 'coin', x: 1800, y: G - 54, w: 24, h: 24 },
      { id: 'ty1_c2', type: 'coin', x: 1920, y: G - 108, w: 24, h: 24 },
      { id: 'ty1_c3', type: 'coin', x: 2040, y: G - 54, w: 24, h: 24 },
      { id: 'ty1_c4', type: 'coin', x: 2160, y: G - 108, w: 24, h: 24 },
      { id: 'ty1_c5', type: 'coin', x: 2280, y: G - 54, w: 24, h: 24 },
      { id: 'ty1_gate3', type: 'gate', x: 2480, y: G - 130, w: 34, h: 130, open: false },

      // Goal
      { id: 'ty1_goal', type: 'goal', x: 2900, y: G - 120, w: 56, h: 120 },
    ],
    enemies: [
      { id: 'ty1_r1', type: 'robot', word: 'Robot', x: 2660, y: G - 24, patrolRange: 80, hp: 2 },
      { id: 'ty1_hop1', type: 'hopper', word: 'Toy Frog', x: 900, y: G - 26, patrolRange: 85, hp: 2 },
    ],
    missions: [
      {
        id: 'mty1_bear',
        triggerX: 40,
        checkpointX: 60,
        type: 'shoot_word_target',
        targetWord: 'bear',
        text: 'Shoot the bear!',
        jp: 'クマ（🧸）の的を撃とう！',
        timeLimit: 25,
        gateId: 'ty1_gate1',
      },
      {
        id: 'mty1_toy',
        triggerX: 870,
        checkpointX: 890,
        type: 'sequence',
        subType: 'shoot_letters',
        steps: ['T', 'O', 'Y'],
        text: 'Spell TOY!',
        spokenText: 'Spell toy! T, O, Y!',
        jp: 'T → O → Y の順番に撃って TOY を作ろう！',
        timeLimit: 30,
        gateId: 'ty1_gate2',
      },
      {
        id: 'mty1_coins',
        triggerX: 1670,
        checkpointX: 1690,
        type: 'collect_coins',
        targetCount: 5,
        text: 'Get 5 coins!',
        jp: 'コインを5まい集めよう！',
        timeLimit: 25,
        gateId: 'ty1_gate3',
      },
    ],
  },

  'toy-2': {
    id: 'toy-2',
    name: 'Toy 2: Train Track',
    world: 'toy',
    width: 3100,
    startX: 60,
    objects: [
      // Area 1: Shoot the square!
      { id: 'ty2_sh1', type: 'shape_target', shape: 'circle', color: 'red', x: 300, y: G - 62, w: 46, h: 46 },
      { id: 'ty2_sh2', type: 'shape_target', shape: 'square', color: 'blue', x: 460, y: G - 126, w: 46, h: 46 },
      { id: 'ty2_sh3', type: 'shape_target', shape: 'triangle', color: 'yellow', x: 620, y: G - 62, w: 46, h: 46 },
      { id: 'ty2_gate1', type: 'gate', x: 840, y: G - 130, w: 34, h: 130, open: false },

      // Area 2: Jump on the box, then the tree!
      { id: 'ty2_box', type: 'box', x: 1080, y: G - 54, w: 54, h: 54 },
      { id: 'ty2_tree', type: 'tree', x: 1260, y: G - 125, w: 120, h: 26 },
      { id: 'ty2_gate2', type: 'gate', x: 1600, y: G - 130, w: 34, h: 130, open: false },

      // Area 3: Phonics! Ball starts with...? (B / D / T)
      { id: 'ty2_pb', type: 'letter_target', letter: 'B', x: 1840, y: G - 62, w: 44, h: 44 },
      { id: 'ty2_pd', type: 'letter_target', letter: 'D', x: 2020, y: G - 122, w: 44, h: 44 },
      { id: 'ty2_pt', type: 'letter_target', letter: 'T', x: 2200, y: G - 62, w: 44, h: 44 },
      { id: 'ty2_gate3', type: 'gate', x: 2500, y: G - 130, w: 34, h: 130, open: false },

      // Goal
      { id: 'ty2_goal', type: 'goal', x: 2900, y: G - 120, w: 56, h: 120 },
    ],
    enemies: [
      { id: 'ty2_t1', type: 'turret', word: 'Turret', x: 2100, y: G - 26, hp: 2, shootInterval: 1.9 },
      { id: 'ty2_t2', type: 'turret', word: 'Turret', x: 2340, y: G - 26, hp: 2, shootInterval: 1.8 },
      { id: 'ty2_dr1', type: 'drone', word: 'Toy Drone', x: 1120, y: G - 175, patrolRange: 90, hp: 2, shootInterval: 2.2 },
    ],
    missions: [
      {
        id: 'mty2_sq',
        triggerX: 40,
        checkpointX: 60,
        type: 'shoot_shape',
        targetShape: 'square',
        text: 'Shoot the square!',
        jp: '四角（SQUARE）の的を撃とう！',
        timeLimit: 25,
        gateId: 'ty2_gate1',
      },
      {
        id: 'mty2_seq',
        triggerX: 890,
        checkpointX: 910,
        type: 'sequence',
        subType: 'jump_objects',
        steps: ['ty2_box', 'ty2_tree'],
        text: 'Jump on the box, then the tree!',
        jp: 'まず箱（BOX）、つぎに木（TREE）に飛び乗ろう！',
        timeLimit: 30,
        gateId: 'ty2_gate2',
      },
      {
        id: 'mty2_phonics_b',
        triggerX: 1650,
        checkpointX: 1670,
        type: 'shoot_letter',
        targetLetter: 'B',
        text: 'Ball starts with...?',
        spokenText: 'Ball starts with what letter?',
        jp: 'Ball（ボール）の最初の文字を撃とう！',
        timeLimit: 25,
        gateId: 'ty2_gate3',
      },
    ],
  },

  'toy-2b': {
    id: 'toy-2b',
    name: 'Toy 3: Clockwork Box',
    world: 'toy',
    width: 3100,
    startX: 60,
    objects: [
      // Area 1: What is 6 + 3?
      { id: 'ty2b_n7', type: 'number_target', num: 7, x: 300, y: G - 62, w: 44, h: 44 },
      { id: 'ty2b_n8', type: 'number_target', num: 8, x: 460, y: G - 122, w: 44, h: 44 },
      { id: 'ty2b_n9', type: 'number_target', num: 9, x: 620, y: G - 62, w: 44, h: 44 },
      { id: 'ty2b_gate1', type: 'gate', x: 840, y: G - 130, w: 34, h: 130, open: false },

      // Area 2: Shoot 5 times!
      { id: 'ty2b_c1', type: 'coin', x: 1120, y: G - 68, w: 24, h: 24 },
      { id: 'ty2b_gate2', type: 'gate', x: 1460, y: G - 130, w: 34, h: 130, open: false },

      // Area 3: Shoot the big slime!
      { id: 'ty2b_gate3', type: 'gate', x: 2380, y: G - 130, w: 34, h: 130, open: false },

      // Goal
      { id: 'ty2b_goal', type: 'goal', x: 2900, y: G - 120, w: 56, h: 120 },
    ],
    enemies: [
      { id: 'ty2b_small', type: 'blue_slime', word: 'Small Slime', sizeTag: 'small', scale: 0.72, x: 1800, y: G - 24, patrolRange: 65, hp: 1 },
      { id: 'ty2b_big', type: 'red_slime', word: 'Big Slime', sizeTag: 'big', scale: 1.75, x: 2100, y: G - 24, patrolRange: 75, hp: 3 },
    ],
    missions: [
      {
        id: 'mty2b_math',
        triggerX: 40,
        checkpointX: 60,
        type: 'shoot_number',
        targetNum: 9,
        text: 'What is 6 + 3?',
        spokenText: 'What is six plus three?',
        jp: '6 たす 3 はいくつ？ 正しい数字を撃とう！',
        timeLimit: 25,
        gateId: 'ty2b_gate1',
      },
      {
        id: 'mty2b_shoot5',
        triggerX: 890,
        checkpointX: 910,
        type: 'shoot_count',
        targetCount: 5,
        text: 'Shoot 5 times!',
        jp: '5回ショットを撃とう！',
        timeLimit: 20,
        gateId: 'ty2b_gate2',
      },
      {
        id: 'mty2b_big',
        triggerX: 1510,
        checkpointX: 1530,
        type: 'defeat_enemy_type',
        targetId: 'ty2b_big',
        forbiddenIds: ['ty2b_small'],
        targetCount: 1,
        text: 'Shoot the big slime!',
        jp: '大きいスライムを撃とう！（小さい方は撃たないで）',
        timeLimit: 30,
        gateId: 'ty2b_gate3',
      },
    ],
  },

  'toy-3': {
    id: 'toy-3',
    name: 'Toy 4: Mecha Bear',
    world: 'toy',
    width: 2200,
    startX: 60,
    isBossStage: true,
    objects: [
      { id: 'ty3_c1', type: 'coin', x: 220, y: G - 54, w: 24, h: 24 },
      { id: 'ty3_c2', type: 'coin', x: 330, y: G - 94, w: 24, h: 24 },
      { id: 'ty3_c3', type: 'coin', x: 440, y: G - 54, w: 24, h: 24 },
      { id: 'ty3_box', type: 'box', x: 560, y: G - 48, w: 48, h: 48 },
    ],
    enemies: [],
    missions: [],
    boss: {
      id: 'mecha_bear',
      name: 'Mecha Bear',
      triggerX: 720,
      arenaLeft: 700,
      arenaRight: 2140,
      x: 1840,
      hp: 22,
    },
  },
};
