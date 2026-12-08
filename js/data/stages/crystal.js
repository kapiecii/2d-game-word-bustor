import { CONFIG } from '../../config.js';

const G = CONFIG.GROUND_Y;

export const CRYSTAL_STAGES = {
  'crystal-1': {
    id: 'crystal-1',
    name: 'Crystal 1: Gem Tunnel',
    world: 'crystal',
    width: 3100,
    startX: 60,
    objects: [
      // Area 1: Shoot the diamond! (Picture-word matching)
      { id: 'cr1_w1', type: 'word_target', word: 'crown', icon: '👑', x: 280, y: G - 62, w: 48, h: 48 },
      { id: 'cr1_w2', type: 'word_target', word: 'diamond', icon: '💎', x: 440, y: G - 124, w: 48, h: 48 },
      { id: 'cr1_w3', type: 'word_target', word: 'ring', icon: '💍', x: 600, y: G - 62, w: 48, h: 48 },
      { id: 'cr1_gate1', type: 'gate', x: 820, y: G - 130, w: 34, h: 130, open: false },

      // Area 2: Break the ice!
      { id: 'cr1_ice', type: 'ice', x: 1180, y: G - 78, w: 66, h: 78, broken: false },
      { id: 'cr1_gate2', type: 'gate', x: 1520, y: G - 130, w: 34, h: 130, open: false },

      // Area 3: Spell GEM!
      { id: 'cr1_lg', type: 'letter_target', letter: 'G', resetOnFail: true, x: 1800, y: G - 62, w: 44, h: 44 },
      { id: 'cr1_le', type: 'letter_target', letter: 'E', resetOnFail: true, x: 1960, y: G - 122, w: 44, h: 44 },
      { id: 'cr1_lm', type: 'letter_target', letter: 'M', resetOnFail: true, x: 2120, y: G - 62, w: 44, h: 44 },
      { id: 'cr1_gate3', type: 'gate', x: 2400, y: G - 130, w: 34, h: 130, open: false },

      // Goal
      { id: 'cr1_c1', type: 'coin', x: 2640, y: G - 76, w: 24, h: 24 },
      { id: 'cr1_goal', type: 'goal', x: 2900, y: G - 120, w: 56, h: 120 },
    ],
    enemies: [
      { id: 'cr1_gh1', type: 'ghost', word: 'Crystal Ghost', x: 960, y: G - 155, patrolRange: 95, hp: 2 },
      { id: 'cr1_kn1', type: 'knight', word: 'Crystal Knight', x: 1760, y: G - 34, patrolRange: 95, hp: 3 },
    ],
    missions: [
      {
        id: 'mcr1_gem',
        triggerX: 40,
        checkpointX: 60,
        type: 'shoot_word_target',
        targetWord: 'diamond',
        text: 'Shoot the diamond!',
        jp: 'ダイヤモンド（💎）の的を撃とう！',
        timeLimit: 25,
        gateId: 'cr1_gate1',
      },
      {
        id: 'mcr1_ice',
        triggerX: 870,
        checkpointX: 890,
        type: 'break_object',
        targetId: 'cr1_ice',
        text: 'Break the ice!',
        jp: 'チャージショットでクリスタル氷をこわそう！',
        timeLimit: 30,
        gateId: 'cr1_gate2',
      },
      {
        id: 'mcr1_spell',
        triggerX: 1570,
        checkpointX: 1590,
        type: 'sequence',
        subType: 'shoot_letters',
        steps: ['G', 'E', 'M'],
        text: 'Spell GEM!',
        spokenText: 'Spell gem! G, E, M!',
        jp: 'G → E → M の順番に撃って GEM を作ろう！',
        timeLimit: 30,
        gateId: 'cr1_gate3',
      },
    ],
  },

  'crystal-2': {
    id: 'crystal-2',
    name: 'Crystal 2: Prism Bridge',
    world: 'crystal',
    width: 3100,
    startX: 60,
    objects: [
      // Area 1: Subtraction! What is 8 - 3?
      { id: 'cr2_n4', type: 'number_target', num: 4, x: 300, y: G - 62, w: 44, h: 44 },
      { id: 'cr2_n5', type: 'number_target', num: 5, x: 460, y: G - 122, w: 44, h: 44 },
      { id: 'cr2_n7', type: 'number_target', num: 7, x: 620, y: G - 62, w: 44, h: 44 },
      { id: 'cr2_gate1', type: 'gate', x: 840, y: G - 130, w: 34, h: 130, open: false },

      // Area 2: Stop the laser!
      { id: 'cr2_sw', type: 'switch', color: 'blue', label: 'LASER SWITCH', controlsLaserId: 'cr2_laser', x: 1180, y: G - 122, w: 40, h: 40 },
      { id: 'cr2_laser', type: 'laser', active: true, x: 1460, y: G - 160, w: 22, h: 160 },

      // Area 3: Shoot 2 turrets!
      { id: 'cr2_box', type: 'box', x: 1760, y: G - 48, w: 48, h: 48 },
      { id: 'cr2_gate3', type: 'gate', x: 2480, y: G - 130, w: 34, h: 130, open: false },

      // Goal
      { id: 'cr2_goal', type: 'goal', x: 2900, y: G - 120, w: 56, h: 120 },
    ],
    enemies: [
      { id: 'cr2_t1', type: 'turret', word: 'Turret', x: 2060, y: G - 26, hp: 2, shootInterval: 1.8 },
      { id: 'cr2_t2', type: 'turret', word: 'Turret', x: 2300, y: G - 26, hp: 2, shootInterval: 1.7 },
    ],
    missions: [
      {
        id: 'mcr2_sub',
        triggerX: 40,
        checkpointX: 60,
        type: 'shoot_number',
        targetNum: 5,
        text: 'What is 8 - 3?',
        spokenText: 'What is eight minus three?',
        jp: '8 ひく 3 はいくつ？ 正しい数字を撃とう！',
        timeLimit: 25,
        gateId: 'cr2_gate1',
      },
      {
        id: 'mcr2_laser',
        triggerX: 890,
        checkpointX: 910,
        type: 'shoot_switch',
        targetId: 'cr2_sw',
        text: 'Stop the laser!',
        jp: 'スイッチを撃ってレーザーを止めよう！',
        timeLimit: 25,
      },
      {
        id: 'mcr2_tur',
        triggerX: 1530,
        checkpointX: 1550,
        type: 'defeat_enemy_type',
        targetType: 'turret',
        targetCount: 2,
        text: 'Shoot 2 turrets!',
        jp: 'タレットを2たい倒そう！',
        timeLimit: 30,
        gateId: 'cr2_gate3',
      },
    ],
  },

  'crystal-2b': {
    id: 'crystal-2b',
    name: 'Crystal 3: Diamond Core',
    world: 'crystal',
    width: 3100,
    startX: 60,
    objects: [
      // Area 1: Jump and shoot 4 times!
      { id: 'cr2b_c1', type: 'coin', x: 260, y: G - 96, w: 24, h: 24 },
      { id: 'cr2b_gate1', type: 'gate', x: 660, y: G - 130, w: 34, h: 130, open: false },

      // Area 2: Spell WIN!
      { id: 'cr2b_lw', type: 'letter_target', letter: 'W', resetOnFail: true, x: 960, y: G - 62, w: 44, h: 44 },
      { id: 'cr2b_li', type: 'letter_target', letter: 'I', resetOnFail: true, x: 1120, y: G - 122, w: 44, h: 44 },
      { id: 'cr2b_ln', type: 'letter_target', letter: 'N', resetOnFail: true, x: 1280, y: G - 62, w: 44, h: 44 },
      { id: 'cr2b_gate2', type: 'gate', x: 1540, y: G - 130, w: 34, h: 130, open: false },

      // Area 3: Dodge the shots!
      { id: 'cr2b_box', type: 'box', x: 1840, y: G - 48, w: 48, h: 48 },
      { id: 'cr2b_gate3', type: 'gate', x: 2460, y: G - 130, w: 34, h: 130, open: false },

      // Goal
      { id: 'cr2b_goal', type: 'goal', x: 2900, y: G - 120, w: 56, h: 120 },
    ],
    enemies: [
      { id: 'cr2b_t1', type: 'turret', word: 'Turret', x: 2300, y: G - 26, hp: 3, shootInterval: 1.5 },
      { id: 'cr2b_nj1', type: 'ninja_bot', word: 'Crystal Ninja', x: 1140, y: G - 32, patrolRange: 95, hp: 2, shootInterval: 1.9 },
    ],
    missions: [
      {
        id: 'mcr2b_jshoot',
        triggerX: 40,
        checkpointX: 60,
        type: 'jump_shoot',
        targetCount: 4,
        text: 'Jump and shoot 4 times!',
        jp: 'ジャンプしながら4回撃とう！',
        timeLimit: 25,
        gateId: 'cr2b_gate1',
      },
      {
        id: 'mcr2b_win',
        triggerX: 710,
        checkpointX: 730,
        type: 'sequence',
        subType: 'shoot_letters',
        steps: ['W', 'I', 'N'],
        text: 'Spell WIN!',
        spokenText: 'Spell win! W, I, N!',
        jp: 'W → I → N の順番に撃って WIN を作ろう！',
        timeLimit: 30,
        gateId: 'cr2b_gate2',
      },
      {
        id: 'mcr2b_dodge',
        triggerX: 1590,
        checkpointX: 1610,
        type: 'dodge_shots',
        holdSeconds: 5,
        text: 'Dodge the shots!',
        jp: '弾に当たらずに5びょうよけよう！',
        timeLimit: 25,
        gateId: 'cr2b_gate3',
      },
    ],
  },

  'crystal-3': {
    id: 'crystal-3',
    name: 'Crystal 4: Crystal Phoenix',
    world: 'crystal',
    width: 2200,
    startX: 60,
    isBossStage: true,
    objects: [
      { id: 'cr3_c1', type: 'coin', x: 220, y: G - 54, w: 24, h: 24 },
      { id: 'cr3_c2', type: 'coin', x: 330, y: G - 94, w: 24, h: 24 },
      { id: 'cr3_c3', type: 'coin', x: 440, y: G - 54, w: 24, h: 24 },
      { id: 'cr3_box', type: 'box', x: 560, y: G - 48, w: 48, h: 48 },
    ],
    enemies: [],
    missions: [],
    boss: {
      id: 'crystal_phoenix',
      name: 'Crystal Phoenix',
      triggerX: 720,
      arenaLeft: 700,
      arenaRight: 2140,
      x: 1840,
      hp: 24,
    },
  },
};
