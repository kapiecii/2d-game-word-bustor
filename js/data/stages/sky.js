import { CONFIG } from '../../config.js';

const G = CONFIG.GROUND_Y;

export const SKY_STAGES = {
  'sky-1': {
    id: 'sky-1',
    name: 'Sky 1: Cloud Highway',
    world: 'sky',
    width: 3100,
    startX: 60,
    objects: [
      // Area 1: Shoot the cloud! (Picture-word matching)
      { id: 'k1_w1', type: 'word_target', word: 'sun', icon: '☀', x: 240, y: G - 62, w: 48, h: 48 },
      { id: 'k1_w2', type: 'word_target', word: 'cloud', icon: '☁', x: 380, y: G - 124, w: 48, h: 48 },
      { id: 'k1_w3', type: 'word_target', word: 'rainbow', icon: '🌈', x: 520, y: G - 62, w: 48, h: 48 },
      { id: 'kgate1', type: 'gate', x: 640, y: G - 130, w: 34, h: 130, open: false },

      // Area 2: Stay on the tree!
      { id: 'kbox1', type: 'box', x: 840, y: G - 48, w: 48, h: 48 },
      { id: 'ktree1', type: 'tree', x: 1000, y: G - 125, w: 130, h: 26 },
      { id: 'kgate2', type: 'gate', x: 1360, y: G - 130, w: 34, h: 130, open: false },

      // Area 3: Shoot 3 bats!
      { id: 'ktree2', type: 'tree', x: 1620, y: G - 108, w: 120, h: 26 },
      { id: 'kgate3', type: 'gate', x: 2460, y: G - 130, w: 34, h: 130, open: false },

      // Goal
      { id: 'kc3', type: 'coin', x: 2660, y: G - 76, w: 24, h: 24 },
      { id: 'kgoal1', type: 'goal', x: 2900, y: G - 120, w: 56, h: 120 },
    ],
    enemies: [
      { id: 'ke_bat1', type: 'bat', word: 'Bat', x: 1780, y: G - 150, patrolRange: 85, hp: 1 },
      { id: 'ke_bat2', type: 'bat', word: 'Bat', x: 2000, y: G - 115, patrolRange: 85, hp: 1 },
      { id: 'ke_bat3', type: 'bat', word: 'Bat', x: 2220, y: G - 165, patrolRange: 85, hp: 1 },
      { id: 'k1_dr1', type: 'drone', word: 'Cloud Drone', x: 820, y: G - 180, patrolRange: 95, hp: 2, shootInterval: 2.3 },
    ],
    missions: [
      {
        id: 'mk1_cloud',
        triggerX: 40,
        checkpointX: 60,
        type: 'shoot_word_target',
        targetWord: 'cloud',
        text: 'Shoot the cloud!',
        jp: '雲（☁）の的を撃とう！',
        timeLimit: 25,
        gateId: 'kgate1',
      },
      {
        id: 'mk1_stay',
        triggerX: 690,
        checkpointX: 710,
        type: 'stay_on_object',
        targetId: 'ktree1',
        holdSeconds: 3,
        text: 'Stay on the tree!',
        jp: '木の上に3びょう乗りつづけよう！',
        timeLimit: 25,
        gateId: 'kgate2',
      },
      {
        id: 'mk1_bats',
        triggerX: 1410,
        checkpointX: 1430,
        type: 'defeat_enemy_type',
        targetType: 'bat',
        targetCount: 3,
        text: 'Shoot 3 bats!',
        jp: 'コウモリを3びき撃とう！',
        timeLimit: 35,
        gateId: 'kgate3',
      },
    ],
  },

  'sky-2': {
    id: 'sky-2',
    name: 'Sky 2: Storm Tower',
    world: 'sky',
    width: 3150,
    startX: 60,
    objects: [
      // Area 1: Jump on the box, then the tree!
      { id: 'kbox2_1', type: 'box', x: 300, y: G - 54, w: 54, h: 54 },
      { id: 'ktree2_1', type: 'tree', x: 470, y: G - 125, w: 120, h: 26 },
      { id: 'kgate2_1', type: 'gate', x: 780, y: G - 130, w: 34, h: 130, open: false },

      // Area 2: Get the red star!
      { id: 'kstar_y', type: 'star', color: 'yellow', x: 980, y: G - 48, w: 30, h: 30 },
      { id: 'kstar_r', type: 'star', color: 'red', x: 1180, y: G - 115, w: 30, h: 30 },
      { id: 'kstar_b', type: 'star', color: 'blue', x: 1380, y: G - 48, w: 30, h: 30 },
      { id: 'kgate2_2', type: 'gate', x: 1600, y: G - 130, w: 34, h: 130, open: false },

      // Area 3: What is 3 + 5?
      { id: 'k2_n7', type: 'number_target', num: 7, x: 1840, y: G - 62, w: 44, h: 44 },
      { id: 'k2_n8', type: 'number_target', num: 8, x: 2020, y: G - 122, w: 44, h: 44 },
      { id: 'k2_n9', type: 'number_target', num: 9, x: 2200, y: G - 62, w: 44, h: 44 },
      { id: 'kgate2_3', type: 'gate', x: 2440, y: G - 130, w: 34, h: 130, open: false },

      // Goal
      { id: 'kc2_1', type: 'coin', x: 2660, y: G - 76, w: 24, h: 24 },
      { id: 'kgoal2', type: 'goal', x: 2940, y: G - 120, w: 56, h: 120 },
    ],
    enemies: [
      { id: 'ke_tur1', type: 'turret', word: 'Turret', x: 2700, y: G - 26, hp: 2, shootInterval: 2.0 },
    ],
    missions: [
      {
        id: 'mk2_seq_jump',
        triggerX: 40,
        checkpointX: 60,
        type: 'sequence',
        subType: 'jump_objects',
        steps: ['kbox2_1', 'ktree2_1'],
        text: 'Jump on the box, then the tree!',
        jp: 'まず箱（BOX）、つぎに木（TREE）に飛び乗ろう！',
        timeLimit: 30,
        gateId: 'kgate2_1',
      },
      {
        id: 'mk2_star',
        triggerX: 830,
        checkpointX: 850,
        type: 'collect_star',
        targetColor: 'red',
        text: 'Get the red star!',
        jp: '赤いスター（RED STAR）を取ろう！',
        timeLimit: 25,
        gateId: 'kgate2_2',
      },
      {
        id: 'mk2_math',
        triggerX: 1650,
        checkpointX: 1670,
        type: 'shoot_number',
        targetNum: 8,
        text: 'What is 3 + 5?',
        spokenText: 'What is three plus five?',
        jp: '3 たす 5 はいくつ？ 正しい数字を撃とう！',
        timeLimit: 25,
        gateId: 'kgate2_3',
      },
    ],
  },

  'sky-2b': {
    id: 'sky-2b',
    name: 'Sky 3: Rainbow Gate',
    world: 'sky',
    width: 3100,
    startX: 60,
    objects: [
      // Area 1: Opposite of DAY? (SUN / NIGHT / STAR)
      { id: 'k2b_ch1', type: 'choice_target', label: 'SUN', x: 200, y: G - 62, w: 76, h: 42 },
      { id: 'k2b_ch2', type: 'choice_target', label: 'NIGHT', x: 350, y: G - 124, w: 76, h: 42 },
      { id: 'k2b_ch3', type: 'choice_target', label: 'STAR', x: 500, y: G - 62, w: 76, h: 42 },
      { id: 'k2b_gate1', type: 'gate', x: 640, y: G - 130, w: 34, h: 130, open: false },

      // Area 2: Shoot the circle! (Square / Circle / Triangle)
      { id: 'k2b_sh_s', type: 'shape_target', shape: 'square', color: 'red', x: 960, y: G - 62, w: 46, h: 46 },
      { id: 'k2b_sh_c', type: 'shape_target', shape: 'circle', color: 'green', x: 1120, y: G - 126, w: 46, h: 46 },
      { id: 'k2b_sh_t', type: 'shape_target', shape: 'triangle', color: 'yellow', x: 1280, y: G - 62, w: 46, h: 46 },
      { id: 'k2b_gate2', type: 'gate', x: 1520, y: G - 130, w: 34, h: 130, open: false },

      // Area 3: Break the ice!
      { id: 'k2b_ice', type: 'ice', x: 1960, y: G - 78, w: 66, h: 78, broken: false },
      { id: 'k2b_gate3', type: 'gate', x: 2320, y: G - 130, w: 34, h: 130, open: false },

      // Goal
      { id: 'k2b_c2', type: 'coin', x: 2560, y: G - 76, w: 24, h: 24 },
      { id: 'k2b_goal', type: 'goal', x: 2900, y: G - 120, w: 56, h: 120 },
    ],
    enemies: [
      { id: 'k2b_dr1', type: 'drone', word: 'Sky Drone', x: 980, y: G - 175, patrolRange: 95, hp: 2, shootInterval: 2.1 },
      { id: 'k2b_gh1', type: 'ghost', word: 'Cloud Ghost', x: 1860, y: G - 150, patrolRange: 90, hp: 2 },
    ],
    missions: [
      {
        id: 'mk2b_opp_day',
        triggerX: 40,
        checkpointX: 60,
        type: 'shoot_choice',
        targetLabel: 'NIGHT',
        text: 'Opposite of DAY?',
        spokenText: 'What is the opposite of day?',
        jp: 'DAY（ひる）の反対の言葉を撃とう！',
        timeLimit: 25,
        gateId: 'k2b_gate1',
      },
      {
        id: 'mk2b_circle',
        triggerX: 690,
        checkpointX: 710,
        type: 'shoot_shape',
        targetShape: 'circle',
        text: 'Shoot the circle!',
        jp: '丸（CIRCLE）の的を撃とう！',
        timeLimit: 25,
        gateId: 'k2b_gate2',
      },
      {
        id: 'mk2b_ice',
        triggerX: 1570,
        checkpointX: 1590,
        type: 'break_object',
        targetId: 'k2b_ice',
        text: 'Break the ice!',
        jp: 'チャージショットで氷（ICE）をこわそう！',
        timeLimit: 30,
        gateId: 'k2b_gate3',
      },
    ],
  },

  'sky-3': {
    id: 'sky-3',
    name: 'Sky 4: Thunder Bird',
    world: 'sky',
    width: 2200,
    startX: 60,
    isBossStage: true,
    objects: [
      { id: 'kc3_1', type: 'coin', x: 230, y: G - 54, w: 24, h: 24 },
      { id: 'kc3_2', type: 'coin', x: 340, y: G - 94, w: 24, h: 24 },
      { id: 'kc3_3', type: 'coin', x: 450, y: G - 54, w: 24, h: 24 },
      { id: 'kbox3_1', type: 'box', x: 560, y: G - 48, w: 48, h: 48 },
    ],
    enemies: [],
    missions: [],
    boss: {
      id: 'thunder_bird',
      name: 'Thunder Bird',
      triggerX: 720,
      arenaLeft: 700,
      arenaRight: 2140,
      x: 1840,
      hp: 16,
    },
  },
};
