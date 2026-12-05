// World & Stage Registry (16 Worlds x 4 Stages = 64 Stages)

import { FOREST_STAGES } from './stages/forest.js';
import { DESERT_STAGES } from './stages/desert.js';
import { SNOW_STAGES } from './stages/snow.js';
import { ROBOT_STAGES } from './stages/robot.js';
import { OCEAN_STAGES } from './stages/ocean.js';
import { VOLCANO_STAGES } from './stages/volcano.js';
import { SKY_STAGES } from './stages/sky.js';
import { CANDY_STAGES } from './stages/candy.js';
import { SPACE_STAGES } from './stages/space.js';
import { CASTLE_STAGES } from './stages/castle.js';
import { DINO_STAGES } from './stages/dino.js';
import { GHOST_STAGES } from './stages/ghost.js';
import { NINJA_STAGES } from './stages/ninja.js';
import { TOY_STAGES } from './stages/toy.js';
import { PIRATE_STAGES } from './stages/pirate.js';
import { CRYSTAL_STAGES } from './stages/crystal.js';

export const WORLDS = [
  {
    id: 'forest',
    name: '1. Forest World',
    implemented: true,
    stages: [
      { id: 'forest-1', label: 'Forest 1', subtitle: 'Green Meadow', isBoss: false },
      { id: 'forest-2', label: 'Forest 2', subtitle: 'Deep Woods', isBoss: false },
      { id: 'forest-2b', label: 'Forest 3', subtitle: 'Hidden Grove', isBoss: false },
      { id: 'forest-3', label: 'Forest 4', subtitle: 'Forest Guardian', isBoss: true },
    ],
  },
  {
    id: 'desert',
    name: '2. Desert World',
    implemented: true,
    stages: [
      { id: 'desert-1', label: 'Desert 1', subtitle: 'Sandy Trail', isBoss: false },
      { id: 'desert-2', label: 'Desert 2', subtitle: 'Canyon Run', isBoss: false },
      { id: 'desert-2b', label: 'Desert 3', subtitle: 'Pyramid Path', isBoss: false },
      { id: 'desert-3', label: 'Desert 4', subtitle: 'Rock Golem', isBoss: true },
    ],
  },
  {
    id: 'snow',
    name: '3. Snow World',
    implemented: true,
    stages: [
      { id: 'snow-1', label: 'Snow 1', subtitle: 'Frost Path', isBoss: false },
      { id: 'snow-2', label: 'Snow 2', subtitle: 'Ice Cave', isBoss: false },
      { id: 'snow-2b', label: 'Snow 3', subtitle: 'Frozen Peak', isBoss: false },
      { id: 'snow-3', label: 'Snow 4', subtitle: 'Ice Machine', isBoss: true },
    ],
  },
  {
    id: 'robot',
    name: '4. Robot World',
    implemented: true,
    stages: [
      { id: 'robot-1', label: 'Robot 1', subtitle: 'Metal Factory', isBoss: false },
      { id: 'robot-2', label: 'Robot 2', subtitle: 'Laser Core', isBoss: false },
      { id: 'robot-2b', label: 'Robot 3', subtitle: 'Cyber Vault', isBoss: false },
      { id: 'robot-3', label: 'Robot 4', subtitle: 'Mega Robot', isBoss: true },
    ],
  },
  {
    id: 'ocean',
    name: '5. Ocean World',
    implemented: true,
    stages: [
      { id: 'ocean-1', label: 'Ocean 1', subtitle: 'Coral Reef', isBoss: false },
      { id: 'ocean-2', label: 'Ocean 2', subtitle: 'Deep Sea Cave', isBoss: false },
      { id: 'ocean-2b', label: 'Ocean 3', subtitle: 'Sunken Ship', isBoss: false },
      { id: 'ocean-3', label: 'Ocean 4', subtitle: 'Giant Octopus', isBoss: true },
    ],
  },
  {
    id: 'volcano',
    name: '6. Volcano World',
    implemented: true,
    stages: [
      { id: 'volcano-1', label: 'Volcano 1', subtitle: 'Lava Ridge', isBoss: false },
      { id: 'volcano-2', label: 'Volcano 2', subtitle: 'Magma Core', isBoss: false },
      { id: 'volcano-2b', label: 'Volcano 3', subtitle: 'Ash Bridge', isBoss: false },
      { id: 'volcano-3', label: 'Volcano 4', subtitle: 'Fire Dragon', isBoss: true },
    ],
  },
  {
    id: 'sky',
    name: '7. Sky World',
    implemented: true,
    stages: [
      { id: 'sky-1', label: 'Sky 1', subtitle: 'Cloud Highway', isBoss: false },
      { id: 'sky-2', label: 'Sky 2', subtitle: 'Storm Tower', isBoss: false },
      { id: 'sky-2b', label: 'Sky 3', subtitle: 'Rainbow Gate', isBoss: false },
      { id: 'sky-3', label: 'Sky 4', subtitle: 'Thunder Bird', isBoss: true },
    ],
  },
  {
    id: 'candy',
    name: '8. Candy World',
    implemented: true,
    stages: [
      { id: 'candy-1', label: 'Candy 1', subtitle: 'Sugar Path', isBoss: false },
      { id: 'candy-2', label: 'Candy 2', subtitle: 'Cookie Hills', isBoss: false },
      { id: 'candy-2b', label: 'Candy 3', subtitle: 'Donut Bridge', isBoss: false },
      { id: 'candy-3', label: 'Candy 4', subtitle: 'Candy King', isBoss: true },
    ],
  },
  {
    id: 'space',
    name: '9. Space World',
    implemented: true,
    stages: [
      { id: 'space-1', label: 'Space 1', subtitle: 'Star Station', isBoss: false },
      { id: 'space-2', label: 'Space 2', subtitle: 'Moon Crater', isBoss: false },
      { id: 'space-2b', label: 'Space 3', subtitle: 'Nebula Core', isBoss: false },
      { id: 'space-3', label: 'Space 4', subtitle: 'Alien UFO', isBoss: true },
    ],
  },
  {
    id: 'castle',
    name: '10. Castle World',
    implemented: true,
    stages: [
      { id: 'castle-1', label: 'Castle 1', subtitle: 'Stone Bridge', isBoss: false },
      { id: 'castle-2', label: 'Castle 2', subtitle: 'Magic Hall', isBoss: false },
      { id: 'castle-2b', label: 'Castle 3', subtitle: 'Royal Tower', isBoss: false },
      { id: 'castle-3', label: 'Castle 4', subtitle: 'Dark Knight', isBoss: true },
    ],
  },
  {
    id: 'dino',
    name: '11. Dino World',
    implemented: true,
    stages: [
      { id: 'dino-1', label: 'Dino 1', subtitle: 'Fern Valley', isBoss: false },
      { id: 'dino-2', label: 'Dino 2', subtitle: 'Fossil Ridge', isBoss: false },
      { id: 'dino-2b', label: 'Dino 3', subtitle: 'Volcanic Jungle', isBoss: false },
      { id: 'dino-3', label: 'Dino 4', subtitle: 'T-Rex King', isBoss: true },
    ],
  },
  {
    id: 'ghost',
    name: '12. Ghost World',
    implemented: true,
    stages: [
      { id: 'ghost-1', label: 'Ghost 1', subtitle: 'Spooky Garden', isBoss: false },
      { id: 'ghost-2', label: 'Ghost 2', subtitle: 'Haunted Hall', isBoss: false },
      { id: 'ghost-2b', label: 'Ghost 3', subtitle: 'Moonlit Attic', isBoss: false },
      { id: 'ghost-3', label: 'Ghost 4', subtitle: 'Phantom Ghost', isBoss: true },
    ],
  },
  {
    id: 'ninja',
    name: '13. Ninja World',
    implemented: true,
    stages: [
      { id: 'ninja-1', label: 'Ninja 1', subtitle: 'Bamboo Path', isBoss: false },
      { id: 'ninja-2', label: 'Ninja 2', subtitle: 'Sakura Roofs', isBoss: false },
      { id: 'ninja-2b', label: 'Ninja 3', subtitle: 'Shogun Keep', isBoss: false },
      { id: 'ninja-3', label: 'Ninja 4', subtitle: 'Shadow Shogun', isBoss: true },
    ],
  },
  {
    id: 'toy',
    name: '14. Toy World',
    implemented: true,
    stages: [
      { id: 'toy-1', label: 'Toy 1', subtitle: 'Block City', isBoss: false },
      { id: 'toy-2', label: 'Toy 2', subtitle: 'Train Track', isBoss: false },
      { id: 'toy-2b', label: 'Toy 3', subtitle: 'Clockwork Box', isBoss: false },
      { id: 'toy-3', label: 'Toy 4', subtitle: 'Mecha Bear', isBoss: true },
    ],
  },
  {
    id: 'pirate',
    name: '15. Pirate World',
    implemented: true,
    stages: [
      { id: 'pirate-1', label: 'Pirate 1', subtitle: 'Harbor Dock', isBoss: false },
      { id: 'pirate-2', label: 'Pirate 2', subtitle: 'Treasure Beach', isBoss: false },
      { id: 'pirate-2b', label: 'Pirate 3', subtitle: 'Skull Cove', isBoss: false },
      { id: 'pirate-3', label: 'Pirate 4', subtitle: 'Captain Shark', isBoss: true },
    ],
  },
  {
    id: 'crystal',
    name: '16. Crystal World',
    implemented: true,
    stages: [
      { id: 'crystal-1', label: 'Crystal 1', subtitle: 'Gem Tunnel', isBoss: false },
      { id: 'crystal-2', label: 'Crystal 2', subtitle: 'Prism Bridge', isBoss: false },
      { id: 'crystal-2b', label: 'Crystal 3', subtitle: 'Diamond Core', isBoss: false },
      { id: 'crystal-3', label: 'Crystal 4', subtitle: 'Crystal Phoenix', isBoss: true },
    ],
  },
];

const STAGE_DATA_MAP = {
  ...FOREST_STAGES,
  ...DESERT_STAGES,
  ...SNOW_STAGES,
  ...ROBOT_STAGES,
  ...OCEAN_STAGES,
  ...VOLCANO_STAGES,
  ...SKY_STAGES,
  ...CANDY_STAGES,
  ...SPACE_STAGES,
  ...CASTLE_STAGES,
  ...DINO_STAGES,
  ...GHOST_STAGES,
  ...NINJA_STAGES,
  ...TOY_STAGES,
  ...PIRATE_STAGES,
  ...CRYSTAL_STAGES,
};

export function getStageData(stageId) {
  return STAGE_DATA_MAP[stageId] || null;
}

export function getNextPlayableStageId(currentStageId) {
  const all = WORLDS.flatMap((w) =>
    w.stages.map((s) => ({ ...s, implemented: w.implemented }))
  );
  const idx = all.findIndex((s) => s.id === currentStageId);
  if (idx === -1 || idx + 1 >= all.length) return null;
  const next = all[idx + 1];
  return next.implemented ? next.id : null;
}

export function getStageMeta(stageId) {
  for (const w of WORLDS) {
    for (const s of w.stages) {
      if (s.id === stageId) return { ...s, worldName: w.name };
    }
  }
  return null;
}
