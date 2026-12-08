import { CONFIG } from '../../config.js';

const G = CONFIG.GROUND_Y;

export const PIRATE_STAGES = {
  'pirate-1': {
    id: 'pirate-1',
    name: 'Pirate 1: Harbor Dock',
    world: 'pirate',
    width: 3100,
    startX: 60,
    objects: [
      // Area 1: Shoot the ship! (Picture-word matching)
      { id: 'pi1_w1', type: 'word_target', word: 'fish', icon: '🐟', x: 280, y: G - 62, w: 48, h: 48 },
      { id: 'pi1_w2', type: 'word_target', word: 'ship', icon: '⛵', x: 440, y: G - 124, w: 48, h: 48 },
      { id: 'pi1_w3', type: 'word_target', word: 'island', icon: '🏝', x: 600, y: G - 62, w: 48, h: 48 },
      { id: 'pi1_gate1', type: 'gate', x: 820, y: G - 130, w: 34, h: 130, open: false },

      // Area 2: Get the key!
      { id: 'pi1_box', type: 'box', x: 1020, y: G - 48, w: 48, h: 48 },
      { id: 'pi1_tree', type: 'tree', x: 1180, y: G - 125, w: 120, h: 26 },
      { id: 'pi1_key', type: 'key', x: 1228, y: G - 165, w: 24, h: 28 },
      { id: 'pi1_gate2', type: 'gate', x: 1520, y: G - 130, w: 34, h: 130, open: false },

      // Area 3: Spell SEA!
      { id: 'pi1_ls', type: 'letter_target', letter: 'S', resetOnFail: true, x: 1800, y: G - 62, w: 44, h: 44 },
      { id: 'pi1_le', type: 'letter_target', letter: 'E', resetOnFail: true, x: 1960, y: G - 122, w: 44, h: 44 },
      { id: 'pi1_la', type: 'letter_target', letter: 'A', resetOnFail: true, x: 2120, y: G - 62, w: 44, h: 44 },
      { id: 'pi1_gate3', type: 'gate', x: 2400, y: G - 130, w: 34, h: 130, open: false },

      // Goal
      { id: 'pi1_c1', type: 'coin', x: 2640, y: G - 76, w: 24, h: 24 },
      { id: 'pi1_goal', type: 'goal', x: 2900, y: G - 120, w: 56, h: 120 },
    ],
    enemies: [
      { id: 'pi1_b1', type: 'bat', word: 'Bat', x: 2640, y: G - 150, patrolRange: 85, hp: 1 },
      { id: 'pi1_crab1', type: 'crab', word: 'Pirate Crab', x: 920, y: G - 24, patrolRange: 95, hp: 2 },
      { id: 'pi1_kn1', type: 'knight', word: 'Captain Guard', x: 1760, y: G - 34, patrolRange: 90, hp: 3 },
    ],
    missions: [
      {
        id: 'mpi1_ship',
        triggerX: 40,
        checkpointX: 60,
        type: 'shoot_word_target',
        targetWord: 'ship',
        text: 'Shoot the ship!',
        jp: '船（⛵）の的を撃とう！',
        timeLimit: 25,
        gateId: 'pi1_gate1',
      },
      {
        id: 'mpi1_key',
        triggerX: 870,
        checkpointX: 890,
        type: 'collect_key',
        targetId: 'pi1_key',
        text: 'Get the key!',
        jp: '宝箱のカギを取ろう！',
        timeLimit: 25,
        gateId: 'pi1_gate2',
      },
      {
        id: 'mpi1_sea',
        triggerX: 1570,
        checkpointX: 1590,
        type: 'sequence',
        subType: 'shoot_letters',
        steps: ['S', 'E', 'A'],
        text: 'Spell SEA!',
        spokenText: 'Spell sea! S, E, A!',
        jp: 'S → E → A の順番に撃って SEA を作ろう！',
        timeLimit: 30,
        gateId: 'pi1_gate3',
      },
    ],
  },

  'pirate-2': {
    id: 'pirate-2',
    name: 'Pirate 2: Treasure Beach',
    world: 'pirate',
    width: 3100,
    startX: 60,
    objects: [
      // Area 1: Break the rock!
      { id: 'pi2_rock', type: 'rock', x: 460, y: G - 76, w: 64, h: 76, broken: false },
      { id: 'pi2_gate1', type: 'gate', x: 740, y: G - 130, w: 34, h: 130, open: false },

      // Area 2: Don't jump! Go to the gate!
      { id: 'pi2_c1', type: 'coin', x: 1080, y: G - 42, w: 24, h: 24 },
      { id: 'pi2_gate2', type: 'gate', x: 1420, y: G - 130, w: 34, h: 130, open: false },

      // Area 3: Shoot the smallest number! (7, 2, 9)
      { id: 'pi2_n7', type: 'number_target', num: 7, x: 1780, y: G - 62, w: 44, h: 44 },
      { id: 'pi2_n2', type: 'number_target', num: 2, x: 1980, y: G - 122, w: 44, h: 44 },
      { id: 'pi2_n9', type: 'number_target', num: 9, x: 2180, y: G - 62, w: 44, h: 44 },
      { id: 'pi2_gate3', type: 'gate', x: 2500, y: G - 130, w: 34, h: 130, open: false },

      // Goal
      { id: 'pi2_goal', type: 'goal', x: 2900, y: G - 120, w: 56, h: 120 },
    ],
    enemies: [
      { id: 'pi2_b1', type: 'bat', word: 'Bat', x: 1860, y: G - 150, patrolRange: 85, hp: 1 },
      { id: 'pi2_b2', type: 'bat', word: 'Bat', x: 2080, y: G - 115, patrolRange: 85, hp: 1 },
      { id: 'pi2_b3', type: 'bat', word: 'Bat', x: 2300, y: G - 165, patrolRange: 85, hp: 1 },
    ],
    missions: [
      {
        id: 'mpi2_rock',
        triggerX: 40,
        checkpointX: 60,
        type: 'break_object',
        targetId: 'pi2_rock',
        text: 'Break the rock!',
        jp: 'チャージショットで岩をこわそう！',
        timeLimit: 30,
        gateId: 'pi2_gate1',
      },
      {
        id: 'mpi2_nojump',
        triggerX: 790,
        checkpointX: 810,
        type: 'reach_without_jump',
        targetX: 1350,
        text: "Don't jump! Go to the gate!",
        jp: 'ジャンプしないでゲートまで歩こう！',
        timeLimit: 20,
        gateId: 'pi2_gate2',
      },
      {
        id: 'mpi2_smallest',
        triggerX: 1470,
        checkpointX: 1490,
        type: 'shoot_number',
        targetNum: 2,
        text: 'Shoot the smallest number!',
        jp: 'いちばん小さい数字（SMALLEST）を撃とう！',
        timeLimit: 25,
        gateId: 'pi2_gate3',
      },
    ],
  },

  'pirate-2b': {
    id: 'pirate-2b',
    name: 'Pirate 3: Skull Cove',
    world: 'pirate',
    width: 3100,
    startX: 60,
    objects: [
      // Area 1: Look left, then look right!
      { id: 'pi2b_c1', type: 'coin', x: 240, y: G - 54, w: 24, h: 24 },
      { id: 'pi2b_gate1', type: 'gate', x: 640, y: G - 130, w: 34, h: 130, open: false },

      // Area 2: Shoot red, then yellow!
      { id: 'pi2b_swr', type: 'switch', color: 'red', resetOnFail: true, x: 1020, y: G - 62, w: 38, h: 38 },
      { id: 'pi2b_swy', type: 'switch', color: 'yellow', resetOnFail: true, x: 1220, y: G - 122, w: 38, h: 38 },
      { id: 'pi2b_gate2', type: 'gate', x: 1520, y: G - 130, w: 34, h: 130, open: false },

      // Area 3: Use a big shot!
      { id: 'pi2b_box', type: 'box', x: 1840, y: G - 48, w: 48, h: 48 },
      { id: 'pi2b_gate3', type: 'gate', x: 2360, y: G - 130, w: 34, h: 130, open: false },

      // Goal
      { id: 'pi2b_goal', type: 'goal', x: 2900, y: G - 120, w: 56, h: 120 },
    ],
    enemies: [
      { id: 'pi2b_r1', type: 'robot', word: 'Robot', x: 2080, y: G - 24, patrolRange: 80, hp: 2 },
      { id: 'pi2b_crab1', type: 'crab', word: 'Deck Crab', x: 1040, y: G - 24, patrolRange: 95, hp: 2 },
    ],
    missions: [
      {
        id: 'mpi2b_look',
        triggerX: 40,
        checkpointX: 60,
        type: 'look_left_right',
        text: 'Look left, then look right!',
        jp: 'まず左（←）を向いて、つぎに右（→）を向こう！',
        timeLimit: 20,
        gateId: 'pi2b_gate1',
      },
      {
        id: 'mpi2b_seq',
        triggerX: 690,
        checkpointX: 710,
        type: 'sequence',
        subType: 'shoot_switches',
        steps: ['red', 'yellow'],
        text: 'Shoot red, then yellow!',
        jp: 'まず赤（RED）、つぎに黄（YELLOW）を撃とう！',
        timeLimit: 30,
        gateId: 'pi2b_gate2',
      },
      {
        id: 'mpi2b_charge',
        triggerX: 1570,
        checkpointX: 1590,
        type: 'use_charge_shot',
        targetCount: 1,
        text: 'Use a big shot!',
        jp: 'Zキーを長押ししてチャージショットを撃とう！',
        timeLimit: 25,
        gateId: 'pi2b_gate3',
      },
    ],
  },

  'pirate-3': {
    id: 'pirate-3',
    name: 'Pirate 4: Captain Shark',
    world: 'pirate',
    width: 2200,
    startX: 60,
    isBossStage: true,
    objects: [
      { id: 'pi3_c1', type: 'coin', x: 220, y: G - 54, w: 24, h: 24 },
      { id: 'pi3_c2', type: 'coin', x: 330, y: G - 94, w: 24, h: 24 },
      { id: 'pi3_c3', type: 'coin', x: 440, y: G - 54, w: 24, h: 24 },
      { id: 'pi3_box', type: 'box', x: 560, y: G - 48, w: 48, h: 48 },
    ],
    enemies: [],
    missions: [],
    boss: {
      id: 'captain_shark',
      name: 'Captain Shark',
      triggerX: 720,
      arenaLeft: 700,
      arenaRight: 2140,
      x: 1840,
      hp: 23,
    },
  },
};
