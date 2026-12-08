// Procedural pixel-art sprite generator & cache (no external image files required)

const spriteCache = new Map();

function buildSprite(grid, palette, scale = 3, flipX = false) {
  const rows = grid.length;
  const cols = grid[0].length;
  const canvas = document.createElement('canvas');
  canvas.width = cols * scale;
  canvas.height = rows * scale;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  for (let y = 0; y < rows; y++) {
    const row = grid[y];
    for (let x = 0; x < cols; x++) {
      const ch = row[x];
      const color = palette[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      const drawX = flipX ? (cols - 1 - x) * scale : x * scale;
      ctx.fillRect(drawX, y * scale, scale, scale);
    }
  }
  return canvas;
}

export function getSprite(key, grid, palette, scale = 3, flipX = false) {
  const cacheKey = `${key}_${scale}_${flipX ? 'L' : 'R'}`;
  if (!spriteCache.has(cacheKey)) {
    spriteCache.set(cacheKey, buildSprite(grid, palette, scale, flipX));
  }
  return spriteCache.get(cacheKey);
}

// --- High-Resolution Hero Palettes (24x28 16-bit style) ---
const HERO_PALETTE = {
  O: '#1a1f36', // Dark outline / eyes
  R: '#e63946', // Red suit main
  D: '#9e1c28', // Red suit dark shade
  H: '#ff7582', // Red highlight
  S: '#ffd5b4', // Skin
  T: '#f2b891', // Skin shadow
  K: '#ff9aa2', // Rosy cheek
  W: '#ffffff', // White accent / eye shine
  C: '#4cc9f0', // Arm cannon cyan glow
  B: '#2678b2', // Cannon / visor blue
  G: '#6c7a96', // Cannon metal
  M: '#9fb0cc', // Metal highlight
  Y: '#ffd24c', // Yellow belt / buckle
  N: '#3b281c', // Boy spiky dark brown hair
  L: '#634430', // Boy hair highlight
  F: '#f4a236', // Girl golden-orange ponytail hair
  J: '#ffd166', // Girl hair highlight
  P: '#ff5d9e', // Girl ribbon & skirt accent
  Q: '#ff9ec7', // Girl light pink accent
};

// BOY: Red hero helmet with cyan visor gem, spiky brown hair peeking out,
// red & white hero armor, sturdy boots, cyan arm cannon (24x28)
const BOY_IDLE = [
  '........OOOOOOOO........',
  '......OORRRRRRRROO......',
  '.....ORHHHHHHHHHRRO.....',
  '....ORRRROCCORRRRRO.....',
  '....ORRRROBBORRRRRO.....',
  '...ONNLLLLLLLLRRNNO.....',
  '...ONNNSSSSSSSRNNO......',
  '...ON.OSSSSSSSO..O......',
  '......OSWOSWOSO.........',
  '......OSOOSSOOO.........',
  '......OSSSSSSSSO........',
  '.......OOTTTTOO.........',
  '.....OODWWWWWWDOO.......',
  '....ORRRRRRRRRRROO......',
  '...ORRWWWRRRRGGMMGO.....',
  '...ORRWWWRRRRGGCCCO.....',
  '...ODRRRRRRRRGGCCCO.....',
  '....ODDRRRRRRGGMMGO.....',
  '.....OODYYYYYDOOO.......',
  '.....OORRRRRRRO.........',
  '.....ORRRROORRO.........',
  '.....ORRRROORRO.........',
  '.....ODDDDOODDO.........',
  '.....OOWWOOOWWO.........',
  '....OORRRROORRRRO.......',
  '....ODDDDDOODDDDO.......',
  '....OOOOOOOOOOOOO.......',
  '........................',
];

const BOY_RUN1 = [
  '........OOOOOOOO........',
  '......OORRRRRRRROO......',
  '.....ORHHHHHHHHHRRO.....',
  '....ORRRROCCORRRRRO.....',
  '....ORRRROBBORRRRRO.....',
  '...ONNLLLLLLLLRRNNO.....',
  '...ONNNSSSSSSSRNNO......',
  '...ON.OSSSSSSSO..O......',
  '......OSWOSWOSO.........',
  '......OSOOSSOOO.........',
  '......OSSSSSSSSO........',
  '.......OOTTTTOO.........',
  '.....OODWWWWWWDOO.......',
  '....ORRRRRRRRRRROO......',
  '...ORRWWWRRRRGGMMGO.....',
  '..ODRRWWWRRRRGGCCCO.....',
  '..ODDRRRRRRRRGGCCCO.....',
  '....ODDRRRRRRGGMMGO.....',
  '.....OODYYYYYDOOO.......',
  '....OORRRRRRRRO.........',
  '...ORRRRO..ORRRRO.......',
  '..ORRRRO....ORRRRO......',
  '..OOWWOO.....OOWWOO.....',
  '.OORRRRO......OORRRRO...',
  '.ODDDDDO......ODDDDDO...',
  '.OOOOOOO.......OOOOOO...',
  '........................',
  '........................',
];

const BOY_JUMP = [
  '........OOOOOOOO........',
  '......OORRRRRRRROO......',
  '.....ORHHHHHHHHHRRO.....',
  '....ORRRROCCORRRRRO.....',
  '....ORRRROBBORRRRRO.....',
  '...ONNLLLLLLLLRRNNO.....',
  '...ONNNSSSSSSSRNNO......',
  '...ON.OSSSSSSSO..O......',
  '......OSWOSWOSO.........',
  '......OSOOSSOOO.........',
  '......OSSSSSSSSO........',
  '.......OOTTTTOO.........',
  '...OOOODWWWWWWDOO.......',
  '..ORRWRRRRRRRRRROO......',
  '..ODRRWWWRRRRGGMMGO.....',
  '...ODRRRRRRRRGGCCCO.....',
  '....ODDRRRRRRGGCCCO.....',
  '.....OODYYYYYGGMMGO.....',
  '....OORRRRRRRROOOO......',
  '...ORRRRO.OORRRRO.......',
  '...OOWWOO..OOWWOO.......',
  '..OORRRRO..OORRRRO......',
  '..ODDDDDO..ODDDDDO......',
  '..OOOOOOO..OOOOOOO......',
  '........................',
  '........................',
  '........................',
  '........................',
];

// GIRL: Flowing golden ponytail & bangs, pink ribbon headband, rosy cheeks,
// red & pink-white hero tunic/skirt, sleek boots, cyan arm cannon (24x28)
const GIRL_IDLE = [
  '.......OOOOOOOOO........',
  '.....OOFFJJJJJFFOO......',
  '....OFFJJJJJJJJJFFO.....',
  '..OOOOPPPPRRRRPPPOO.....',
  '.OJJFFOPQQRRRRQQPO......',
  '.OFJFFOFFJJJJJFFFO......',
  'OJJFFOOFSSSSSSFFO.......',
  'OFFFO.OSSSSSSSSFO.......',
  '.OFO..OSWOSWOSOO........',
  '..O...OSOOSSOOFO........',
  '......OKSSSSSKO.........',
  '.......OOTTTTOO.........',
  '.....OOWWWPPWWWOO.......',
  '....ORRRRRRRRRRROO......',
  '...ORRQQQRRRRGGMMGO.....',
  '...ORRQQQRRRRGGCCCO.....',
  '...ODRRRRRRRRGGCCCO.....',
  '....OODYYYYYYGGMMGO.....',
  '...OORRRPPPPPPPROOO.....',
  '..ORRRRRQQQQQQRRRRO.....',
  '..OODDDDDDDDDDDDDOO.....',
  '.....OSSSSOOSSSO........',
  '.....OOWWOOOWWO.........',
  '.....ORRRROORRO.........',
  '....OORRRROORRRRO.......',
  '....ODDDDDOODDDDO.......',
  '....OOOOOOOOOOOOO.......',
  '........................',
];

const GIRL_RUN1 = [
  '.......OOOOOOOOO........',
  '.....OOFFJJJJJFFOO......',
  '....OFFJJJJJJJJJFFO.....',
  '..OOOOPPPPRRRRPPPOO.....',
  'OJJFFOPQQRRRRQQPO.......',
  'OFJFFOFFJJJJJFFFO.......',
  'OJJFO.OFSSSSSSFFO.......',
  '.OFO..OSSSSSSSSFO.......',
  '......OSWOSWOSOO........',
  '......OSOOSSOOFO........',
  '......OKSSSSSKO.........',
  '.......OOTTTTOO.........',
  '.....OOWWWPPWWWOO.......',
  '....ORRRRRRRRRRROO......',
  '...ORRQQQRRRRGGMMGO.....',
  '..ODRRQQQRRRRGGCCCO.....',
  '..ODDRRRRRRRRGGCCCO.....',
  '....OODYYYYYYGGMMGO.....',
  '...OORRRPPPPPPPROOO.....',
  '..ORRRRRQQQQQQRRRRO.....',
  '..OODDDDDDDDDDDDDOO.....',
  '....OSSSSO..OSSSO.......',
  '...OOWWOO....OOWWOO.....',
  '..OORRRRO.....OORRRRO...',
  '..ODDDDDO.....ODDDDDO...',
  '..OOOOOOO......OOOOOO...',
  '........................',
  '........................',
];

const GIRL_JUMP = [
  '.......OOOOOOOOO........',
  '.....OOFFJJJJJFFOO......',
  '....OFFJJJJJJJJJFFO.....',
  '..OOOOPPPPRRRRPPPOO.....',
  'OJJFFOPQQRRRRQQPO.......',
  'OFJFFOFFJJJJJFFFO.......',
  'OJJFO.OFSSSSSSFFO.......',
  '.OFO..OSSSSSSSSFO.......',
  '......OSWOSWOSOO........',
  '......OSOOSSOOFO........',
  '......OKSSSSSKO.........',
  '.......OOTTTTOO.........',
  '...OOOOWWWPPWWWOO.......',
  '..ORRQRRRRRRRRRROO......',
  '..ODRRQQQRRRRGGMMGO.....',
  '...ODRRRRRRRRGGCCCO.....',
  '....OODYYYYYYGGCCCO.....',
  '...OORRRPPPPPPPGMGO.....',
  '..ORRRRRQQQQQQRRROO.....',
  '..OODDDDDDDDDDDDOO......',
  '....OSSSSOOSSSO.........',
  '...OOWWOO..OOWWOO.......',
  '..OORRRRO..OORRRRO......',
  '..ODDDDDO..ODDDDDO......',
  '..OOOOOOO..OOOOOOO......',
  '........................',
  '........................',
  '........................',
];

const SUIT_OVERRIDES = {
  suit_red: { R: '#e63946', D: '#9e1c28', H: '#ff7582' },
  suit_blue: { R: '#2f80ed', D: '#1b498a', H: '#7cc0ff' },
  suit_green: { R: '#2ec4b6', D: '#1b7a72', H: '#80ffdb' },
  suit_pink: { R: '#ff70a6', D: '#c93870', H: '#ffb8d4' },
  suit_ninja: { R: '#2d3748', D: '#141923', H: '#ffd166' },
  suit_ice: { R: '#4cc9f0', D: '#2579a8', H: '#d4f6ff' },
  suit_gold: { R: '#f2b705', D: '#b57b00', H: '#fff08a' },
  suit_galaxy: { R: '#7209b7', D: '#3c096c', H: '#ffd166' },
};

export function getPlayerSprite(charType, state, flipX = false, scale = 2, suitId = 'suit_red') {
  const isGirl = charType === 'girl';
  let grid;
  if (state === 'jump') grid = isGirl ? GIRL_JUMP : BOY_JUMP;
  else if (state === 'run') grid = isGirl ? GIRL_RUN1 : BOY_RUN1;
  else grid = isGirl ? GIRL_IDLE : BOY_IDLE;

  const overrides = SUIT_OVERRIDES[suitId] || SUIT_OVERRIDES.suit_red;
  const palette = { ...HERO_PALETTE, ...overrides };
  return getSprite(`player_hd_${charType}_${state}_${suitId}`, grid, palette, scale, flipX);
}

export function drawPlayerCape(ctx, accessoryId, drawX, drawY, spriteW, spriteH, facing = 1, time = 0) {
  if (accessoryId === 'acc_cape') {
    const wave = Math.sin(time * 9) * 3;
    const backX = facing > 0 ? drawX + spriteW * 0.28 : drawX + spriteW * 0.72;
    const topY = drawY + spriteH * 0.44;
    const tailX = backX - facing * (spriteW * 0.42);
    const bottomY = drawY + spriteH * 0.88 + wave;

    ctx.save();
    ctx.fillStyle = '#e63946';
    ctx.beginPath();
    ctx.moveTo(backX, topY);
    ctx.lineTo(tailX, topY + 6 + wave * 0.5);
    ctx.lineTo(tailX - facing * 4, bottomY);
    ctx.lineTo(backX - facing * 4, bottomY - 4);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#ffd24c';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  } else if (accessoryId === 'acc_wings') {
    const flap = Math.sin(time * 10) * 5;
    const backX = facing > 0 ? drawX + spriteW * 0.28 : drawX + spriteW * 0.72;
    const midY = drawY + spriteH * 0.52;
    const tipX = backX - facing * (spriteW * 0.52);

    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#90e0ef';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(backX, midY);
    ctx.lineTo(tipX, midY - spriteH * 0.26 + flap);
    ctx.lineTo(tipX + facing * 6, midY + spriteH * 0.04 + flap * 0.5);
    ctx.lineTo(tipX + facing * 2, midY + spriteH * 0.16);
    ctx.lineTo(backX, midY + spriteH * 0.14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (accessoryId === 'acc_jetpack') {
    const backX = facing > 0 ? drawX + spriteW * 0.16 : drawX + spriteW * 0.64;
    const jpW = Math.max(8, Math.round(spriteW * 0.2));
    const jpH = Math.round(spriteH * 0.34);
    const jpY = Math.round(drawY + spriteH * 0.42);
    const flameH = 6 + Math.abs(Math.sin(time * 24)) * 9;

    ctx.save();
    ctx.fillStyle = '#8d9cb8';
    ctx.fillRect(backX, jpY, jpW, jpH);
    ctx.strokeStyle = '#2d374c';
    ctx.lineWidth = 2;
    ctx.strokeRect(backX, jpY, jpW, jpH);
    ctx.fillStyle = '#4cc9f0';
    ctx.fillRect(backX + 2, jpY + 4, jpW - 4, 5);
    // Thruster flame
    ctx.fillStyle = '#ff6d00';
    ctx.beginPath();
    ctx.moveTo(backX + 1, jpY + jpH);
    ctx.lineTo(backX + jpW / 2, jpY + jpH + flameH);
    ctx.lineTo(backX + jpW - 1, jpY + jpH);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd24c';
    ctx.fillRect(backX + Math.floor(jpW / 2) - 2, jpY + jpH, 4, Math.max(3, flameH * 0.55));
    ctx.restore();
  } else if (accessoryId === 'acc_dragon_wings') {
    const flap = Math.sin(time * 10) * 6;
    const backX = facing > 0 ? drawX + spriteW * 0.28 : drawX + spriteW * 0.72;
    const midY = drawY + spriteH * 0.52;
    const tipX = backX - facing * (spriteW * 0.6);

    ctx.save();
    ctx.fillStyle = '#c1121f';
    ctx.strokeStyle = '#1a1f36';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(backX, midY);
    ctx.lineTo(tipX, midY - spriteH * 0.32 + flap);
    ctx.lineTo(tipX + facing * 8, midY - spriteH * 0.04 + flap * 0.6);
    ctx.lineTo(tipX + facing * 3, midY + spriteH * 0.12 + flap * 0.3);
    ctx.lineTo(tipX + facing * 12, midY + spriteH * 0.22);
    ctx.lineTo(backX, midY + spriteH * 0.16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

export function drawPlayerFrontAccessory(ctx, accessoryId, drawX, drawY, spriteW, spriteH, facing = 1, time = 0) {
  if (accessoryId === 'acc_crown') {
    const cw = Math.round(spriteW * 0.44);
    const ch = Math.round(spriteH * 0.2);
    const cx = Math.round(drawX + (spriteW - cw) / 2);
    const cy = Math.round(drawY - ch + spriteH * 0.08);
    ctx.save();
    ctx.fillStyle = '#ffd24c';
    ctx.beginPath();
    ctx.moveTo(cx, cy + ch);
    ctx.lineTo(cx, cy + 2);
    ctx.lineTo(cx + cw * 0.28, cy + ch * 0.52);
    ctx.lineTo(cx + cw * 0.5, cy);
    ctx.lineTo(cx + cw * 0.72, cy + ch * 0.52);
    ctx.lineTo(cx + cw, cy + 2);
    ctx.lineTo(cx + cw, cy + ch);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#b57b00';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#f24b59';
    ctx.fillRect(cx + cw * 0.44, cy + ch * 0.58, Math.max(3, cw * 0.14), Math.max(3, ch * 0.28));
    ctx.restore();
  } else if (accessoryId === 'acc_sunglasses') {
    const gw = Math.round(spriteW * 0.36);
    const gh = Math.max(5, Math.round(spriteH * 0.1));
    const gx = facing > 0
      ? Math.round(drawX + spriteW * 0.34)
      : Math.round(drawX + spriteW * 0.30);
    const gy = Math.round(drawY + spriteH * 0.28);
    ctx.save();
    ctx.fillStyle = '#111626';
    ctx.fillRect(gx, gy, gw, gh);
    ctx.fillStyle = '#4cc9f0';
    ctx.fillRect(gx + 2, gy + 1, Math.max(3, gw * 0.28), Math.max(2, gh * 0.45));
    ctx.fillRect(gx + Math.round(gw * 0.56), gy + 1, Math.max(3, gw * 0.28), Math.max(2, gh * 0.45));
    ctx.restore();
  } else if (accessoryId === 'acc_cat_ears') {
    const earW = Math.round(spriteW * 0.18);
    const earH = Math.round(spriteH * 0.18);
    const leftX = Math.round(drawX + spriteW * 0.26);
    const rightX = Math.round(drawX + spriteW * 0.56);
    const baseY = Math.round(drawY + spriteH * 0.08);
    ctx.save();
    [leftX, rightX].forEach((ex) => {
      ctx.fillStyle = '#2d3748';
      ctx.beginPath();
      ctx.moveTo(ex, baseY);
      ctx.lineTo(ex + earW * 0.5, baseY - earH);
      ctx.lineTo(ex + earW, baseY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ff9ec7';
      ctx.beginPath();
      ctx.moveTo(ex + 2, baseY - 1);
      ctx.lineTo(ex + earW * 0.5, baseY - earH * 0.6);
      ctx.lineTo(ex + earW - 2, baseY - 1);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();
  } else if (accessoryId === 'acc_wizard_hat') {
    const brimW = Math.round(spriteW * 0.72);
    const brimH = Math.max(5, Math.round(spriteH * 0.09));
    const bx = Math.round(drawX + (spriteW - brimW) / 2);
    const by = Math.round(drawY + spriteH * 0.02);
    const coneH = Math.round(spriteH * 0.34);
    ctx.save();
    ctx.fillStyle = '#5b3cc4';
    ctx.beginPath();
    ctx.moveTo(bx + brimW * 0.18, by);
    ctx.lineTo(bx + brimW * 0.54, by - coneH);
    ctx.lineTo(bx + brimW * 0.82, by);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3b248a';
    ctx.fillRect(bx, by - 1, brimW, brimH);
    ctx.fillStyle = '#ffd24c';
    ctx.fillRect(bx + brimW * 0.22, by - 4, brimW * 0.56, 3);
    ctx.fillRect(bx + brimW * 0.46, by - coneH * 0.52, 4, 4);
    ctx.restore();
  } else if (accessoryId === 'acc_halo') {
    const bob = Math.sin(time * 5) * 2.5;
    const cx = drawX + spriteW * 0.5;
    const cy = drawY - spriteH * 0.1 + bob;
    ctx.save();
    ctx.strokeStyle = '#ffd24c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, cy, spriteW * 0.25, Math.max(4, spriteH * 0.07), 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  } else if (accessoryId === 'acc_bunny_ears') {
    const earW = Math.max(6, Math.round(spriteW * 0.14));
    const earH = Math.round(spriteH * 0.34);
    const leftX = Math.round(drawX + spriteW * 0.32);
    const rightX = Math.round(drawX + spriteW * 0.54);
    const baseY = Math.round(drawY + spriteH * 0.06);
    ctx.save();
    [leftX, rightX].forEach((ex) => {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#9fb0cc';
      ctx.lineWidth = 1.5;
      ctx.fillRect(ex, baseY - earH, earW, earH);
      ctx.strokeRect(ex, baseY - earH, earW, earH);
      ctx.fillStyle = '#ff9ec7';
      ctx.fillRect(ex + 2, baseY - earH + 3, Math.max(2, earW - 4), earH - 6);
    });
    ctx.restore();
  } else if (accessoryId === 'acc_dino_horns') {
    const baseY = Math.round(drawY + spriteH * 0.1);
    const leftX = Math.round(drawX + spriteW * 0.24);
    const rightX = Math.round(drawX + spriteW * 0.76);
    const h = Math.round(spriteH * 0.22);
    ctx.save();
    ctx.fillStyle = '#ffd166';
    ctx.strokeStyle = '#9e5a00';
    ctx.lineWidth = 2;
    // Left horn
    ctx.beginPath();
    ctx.moveTo(leftX + 5, baseY);
    ctx.lineTo(leftX - 8, baseY - h);
    ctx.lineTo(leftX + 12, baseY - 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Right horn
    ctx.beginPath();
    ctx.moveTo(rightX - 5, baseY);
    ctx.lineTo(rightX + 8, baseY - h);
    ctx.lineTo(rightX - 12, baseY - 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (accessoryId === 'acc_pirate_hat') {
    const hatW = Math.round(spriteW * 0.78);
    const hatH = Math.round(spriteH * 0.24);
    const hx = Math.round(drawX + (spriteW - hatW) / 2);
    const hy = Math.round(drawY - hatH * 0.65);
    ctx.save();
    ctx.fillStyle = '#1d2436';
    ctx.beginPath();
    ctx.moveTo(hx, hy + hatH);
    ctx.lineTo(hx + hatW * 0.14, hy + 2);
    ctx.lineTo(hx + hatW * 0.5, hy - 4);
    ctx.lineTo(hx + hatW * 0.86, hy + 2);
    ctx.lineTo(hx + hatW, hy + hatH);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ffd24c';
    ctx.lineWidth = 2;
    ctx.stroke();
    // Mini skull mark
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(hx + hatW * 0.44, hy + hatH * 0.34, Math.max(5, hatW * 0.12), Math.max(5, hatH * 0.38));
    ctx.restore();
  }
}

// --- Buddy (White + Orange Mini-Drone Navigator, 18x16 HD) ---
const BUDDY_FRAME_0 = [
  '..OOOOOOOOOOOO....',
  '........GG........',
  '.......GGGG.......',
  '.....WWWWWWWW.....',
  '...WWWWWWWWWWWW...',
  '..OWWDDDDDDDDWWO..',
  '..OWDDGGGGGGDDWO..',
  '..OWDGEWEEWEGDWO..',
  '..OWDGEEEEEEGDWO..',
  '..OWDDDDDDDDDDWO..',
  '..OOWWWOOWWWOO....',
  '...WWWWWWWWWW.....',
  '....OOOWWOOO......',
  '......OOOO........',
  '.......YY.........',
  '......Y..Y........',
];

const BUDDY_FRAME_1 = [
  '....OOOOOOOOOOOO..',
  '........GG........',
  '.......GGGG.......',
  '.....WWWWWWWW.....',
  '...WWWWWWWWWWWW...',
  '..OWWDDDDDDDDWWO..',
  '..OWDDGGGGGGDDWO..',
  '..OWDGEWEEWEGDWO..',
  '..OWDGEEEEEEGDWO..',
  '..OWDDDDDDDDDDWO..',
  '..OOWWWOOWWWOO....',
  '...WWWWWWWWWW.....',
  '....OOOWWOOO......',
  '......OOOO........',
  '......Y..Y........',
  '.......YY.........',
];

export function getBuddySprite(frame = 0, mood = 'normal', flipX = false, scale = 2) {
  const glowColor =
    mood === 'happy' ? '#45f28f' : mood === 'encourage' ? '#ffe066' : '#ff9f1c';
  const palette = {
    W: '#f5f8ff',
    O: '#ff8c2b',
    D: '#1d2b45',
    G: '#8d9cb8',
    E: glowColor,
    Y: '#ffd24c',
  };
  const grid = frame % 2 === 0 ? BUDDY_FRAME_0 : BUDDY_FRAME_1;
  return getSprite(`buddy_hd_${frame % 2}_${mood}`, grid, palette, scale, flipX);
}

// --- Enemies ---
const SLIME_GRID = [
  '....XXXX....',
  '..XXHHHHXX..',
  '.XHHXXXXXXX.',
  '.XXWEXXWEXX.',
  'XXXEEXXEEXXX',
  'XXXXXXXXXXXX',
  'XDDDDDDDDDDX',
  '.DDDDDDDDDD.',
];

const BAT_FRAME_0 = [
  'XX........XX',
  'XXX..XX..XXX',
  'XXXXWWWWXXXX',
  '.XXWEWWEWXX.',
  '..XXXXXXXX..',
  '...XX..XX...',
];

const BAT_FRAME_1 = [
  '.....XX.....',
  '....WWWW....',
  '..XWEWWEWX..',
  'XXXXXXXXXXXX',
  'XXX.XXXX.XXX',
  'XX........XX',
];

const TURRET_GRID = [
  '...GGGGGG...',
  '..GLLLLLLG..',
  '.GGDDDDDDGG.',
  'CCDDDRRDDDG.',
  'CCDDDRRDDDG.',
  '.GGDDDDDDGG.',
  '..GGGGGGGG..',
  '.DDDDDDDDDD.',
];

// Frog / Hopper (12x8)
const HOPPER_FRAME_0 = [
  '..GG....GG..',
  '.GWEG..GWEG.',
  '.GGGGGGGGGG.',
  'GGHHHHHHHHGG',
  'GGGGDDDDGGGG',
  '.GGYYYYYYGG.',
  'DDD.GGGG.DDD',
  'DD........DD',
];

const HOPPER_FRAME_1 = [
  '..GG....GG..',
  '.GWEG..GWEG.',
  '.GGGGGGGGGG.',
  'GGHHHHHHHHGG',
  '.GGYYYYYYGG.',
  '..GGGGGGGG..',
  '.DD..GG..DD.',
  'D..........D',
];

// Ghost (12x10)
const GHOST_FRAME_0 = [
  '....WWWW....',
  '..WWCCCCWW..',
  '.WWWWWWWWWW.',
  '.WWEEWWEEWW.',
  'WWWEKWWKEWWW',
  'WWWWWWWWWWWW',
  'WWWWPPPPWWWW',
  'WWWWWWWWWWWW',
  'WW.WW..WW.WW',
  'W...W..W...W',
];

const GHOST_FRAME_1 = [
  '....WWWW....',
  '..WWCCCCWW..',
  '.WWWWWWWWWW.',
  '.WWEEWWEEWW.',
  'WWWEKWWKEWWW',
  'WWWWWWWWWWWW',
  'WWWWPPPPWWWW',
  'WWWWWWWWWWWW',
  '.WW.WWWW.WW.',
  '..W..WW..W..',
];

// Crab (12x8)
const CRAB_FRAME_0 = [
  'RR........RR',
  'RHR..OO..RHR',
  '.RR.OOOO.RR.',
  '..ROOOOOOR..',
  '.RROWOOWORR.',
  '.RROEOOEORR.',
  '..DDDDDDDD..',
  '.DD.DD.DD.DD',
];

const CRAB_FRAME_1 = [
  '.RR......RR.',
  'RHR..OO..RHR',
  'RR..OOOO..RR',
  '..ROOOOOOR..',
  '.RROWOOWORR.',
  '.RROEOOEORR.',
  '..DDDDDDDD..',
  'DD..DD..DD..',
];

// Sky Drone (12x8)
const DRONE_FRAME_0 = [
  'CCC..YY..CCC',
  '.....YY.....',
  '..DDDDDDDD..',
  '.DYYYYYYYYD.',
  'DDYDRRRRDYDD',
  '.DYYYYYYYYD.',
  '..DDDDDDDD..',
  '...C....C...',
];

const DRONE_FRAME_1 = [
  '..CCCYYCCC..',
  '.....YY.....',
  '..DDDDDDDD..',
  '.DYYYYYYYYD.',
  'DDYDRYYRDYDD',
  '.DYYYYYYYYD.',
  '..DDDDDDDD..',
  '...C....C...',
];

// Shield Knight (12x10)
const KNIGHT_FRAME_0 = [
  '....RRRR....',
  '...RRRRRR...',
  '..GGGGGGGG..',
  '.GLLDDDDLLG.',
  'BBGDYYYYDGG.',
  'BBGGGGGGGGG.',
  'BBYGGGGGGGG.',
  'BBGGGGGGGGG.',
  '...DD..DD...',
  '..DDD..DDD..',
];

const KNIGHT_FRAME_1 = [
  '...RRRR.....',
  '...RRRRRR...',
  '..GGGGGGGG..',
  '.GLLDDDDLLG.',
  'BBGDYYYYDGG.',
  'BBGGGGGGGGG.',
  'BBYGGGGGGGG.',
  'BBGGGGGGGGG.',
  '..DD....DD..',
  '.DDD....DDD.',
];

// Shadow Ninja (12x10)
const NINJA_FRAME_0 = [
  '...DDDDDD...',
  '..DRRRRRRD..',
  '..DDSSSSDD..',
  '..DSEDDESD..',
  '..DDDDDDDD..',
  '.DDRRRRRRDD.',
  '..DDDDDD..RR',
  '..DDYDDY....',
  '...DD..DD...',
  '..DD....DD..',
];

const NINJA_FRAME_1 = [
  '...DDDDDD...',
  '..DRRRRRRD..',
  '..DDSSSSDD..',
  '..DSEDDESD..',
  '..DDDDDDDD..',
  '.DDRRRRRRDD.',
  '..DDDDDD.RRR',
  '..DDYDDY....',
  '..DD....DD..',
  '...DD..DD...',
];

export function getEnemySprite(type, frame = 0, flipX = false, scale = 3) {
  if (type === 'red_slime') {
    return getSprite(
      'enemy_red_slime',
      SLIME_GRID,
      { X: '#e63946', H: '#ff8fa3', D: '#9d0208', W: '#ffffff', E: '#1d1e2c' },
      scale,
      flipX
    );
  }
  if (type === 'blue_slime') {
    return getSprite(
      'enemy_blue_slime',
      SLIME_GRID,
      { X: '#2f80ed', H: '#85c1ff', D: '#1b498a', W: '#ffffff', E: '#1d1e2c' },
      scale,
      flipX
    );
  }
  if (type === 'bat') {
    const grid = frame % 2 === 0 ? BAT_FRAME_0 : BAT_FRAME_1;
    return getSprite(
      `enemy_bat_${frame % 2}`,
      grid,
      { X: '#5b3cc4', W: '#f4f7ff', E: '#ff4d6d' },
      scale,
      flipX
    );
  }
  if (type === 'turret') {
    return getSprite(
      'enemy_turret',
      TURRET_GRID,
      { G: '#6c7a96', L: '#a3b3cf', D: '#2d374c', R: '#ff4d4f', C: '#445473' },
      scale,
      flipX
    );
  }
  if (type === 'hopper') {
    const grid = frame % 2 === 0 ? HOPPER_FRAME_0 : HOPPER_FRAME_1;
    return getSprite(
      `enemy_hopper_${frame % 2}`,
      grid,
      { G: '#2dc653', H: '#80ed99', D: '#1b4332', Y: '#d8f3dc', W: '#ffffff', E: '#111626' },
      scale,
      flipX
    );
  }
  if (type === 'ghost') {
    const grid = frame % 2 === 0 ? GHOST_FRAME_0 : GHOST_FRAME_1;
    return getSprite(
      `enemy_ghost_${frame % 2}`,
      grid,
      { W: '#eef6ff', C: '#a8dadc', E: '#1b263b', K: '#4cc9f0', P: '#ff99c8' },
      scale,
      flipX
    );
  }
  if (type === 'crab') {
    const grid = frame % 2 === 0 ? CRAB_FRAME_0 : CRAB_FRAME_1;
    return getSprite(
      `enemy_crab_${frame % 2}`,
      grid,
      { R: '#e63946', H: '#ff9f1c', O: '#f77f00', D: '#9d0208', W: '#ffffff', E: '#111626' },
      scale,
      flipX
    );
  }
  if (type === 'drone') {
    const grid = frame % 2 === 0 ? DRONE_FRAME_0 : DRONE_FRAME_1;
    return getSprite(
      `enemy_drone_${frame % 2}`,
      grid,
      { C: '#90e0ef', Y: '#ffd166', D: '#2b2d42', R: '#ff4d6d' },
      scale,
      flipX
    );
  }
  if (type === 'knight') {
    const grid = frame % 2 === 0 ? KNIGHT_FRAME_0 : KNIGHT_FRAME_1;
    return getSprite(
      `enemy_knight_${frame % 2}`,
      grid,
      { R: '#e63946', G: '#8d99ae', L: '#edf2f4', D: '#2b2d42', B: '#4361ee', Y: '#ffd166' },
      scale,
      flipX
    );
  }
  if (type === 'ninja_bot') {
    const grid = frame % 2 === 0 ? NINJA_FRAME_0 : NINJA_FRAME_1;
    return getSprite(
      `enemy_ninja_bot_${frame % 2}`,
      grid,
      { D: '#1f2438', R: '#e63946', S: '#f4c7a1', E: '#4cc9f0', Y: '#ffd166' },
      scale,
      flipX
    );
  }
  return getSprite(
    'enemy_robot',
    TURRET_GRID,
    { G: '#52796f', L: '#84a98c', D: '#2f3e46', R: '#ffd166', C: '#354f52' },
    scale,
    flipX
  );
}

// --- Boss: Forest Guardian ---
const BOSS_FOREST_0 = [
  '....LLLLLLLL....',
  '..LLGGGGGGGGLL..',
  '.LGGGBBBBBBGGGL.',
  '.GGBBYYYYYYBBGG.',
  'GGBBYEEBBEEYBGGG',
  'GGBBYYYYYYYYBBGG',
  'GGBBBBBBBBBBBBGG',
  '.GBBWWWWWWWWBBG.',
  '.GBBBBBBBBBBBBG.',
  'BBGBBGGGGGGGBBGB',
  'BBGBBGGGGGGGBBGB',
  'BBB.BBBBBBBB.BBB',
  '....BBB..BBB....',
  '...BBBB..BBBB...',
];

const BOSS_FOREST_1 = [
  '...LLLLLLLLLL...',
  '..LLGGGGGGGGLL..',
  '.LGGGBBBBBBGGGL.',
  '.GGBBYYYYYYBBGG.',
  'GGBBYEEBBEEYBGGG',
  'GGBBYYYYYYYYBBGG',
  'GGBBBBBBBBBBBBGG',
  '.GBBWWWWWWWWBBG.',
  'BBGBBBBBBBBBBBGB',
  'BBGBBGGGGGGGBBGB',
  'BBB.BGGGGGG.BBBB',
  '....BBBBBBBB....',
  '...BBB....BBB...',
  '..BBBB....BBBB..',
];

const BOSS_ROCK_0 = [
  '.....GGGGGG.....',
  '...GGLLLLLLGG...',
  '..GLLBBBBBBLLG..',
  '.GLBBOOOOOOBBLG.',
  'GGBBOYYBBYYOBBGG',
  'GGBBBOOOOOOBBBGG',
  'GGBBBBBBBBBBBBGG',
  'GGBBYYBBBBYYBBGG',
  'GGGBBBBBBBBBBGGG',
  'BBBBBBBBBBBBBBBB',
  'BBB.GGGGGGGG.BBB',
  '....BBBBBBBB....',
  '...BBBB..BBBB...',
  '..DDDDD..DDDDD..',
];

const BOSS_ROCK_1 = [
  '....GGGGGGGG....',
  '...GGLLLLLLGG...',
  '..GLLBBBBBBLLG..',
  '.GLBBOOOOOOBBLG.',
  'GGBBOYYBBYYOBBGG',
  'GGBBBOOOOOOBBBGG',
  'GGBBBBBBBBBBBBGG',
  'GGBBYYBBBBYYBBGG',
  'BBBBBBBBBBBBBBBB',
  'BBB.BBBBBBBB.BBB',
  '....GGGGGGGG....',
  '...BBBB..BBBB...',
  '..DDDDD..DDDDD..',
  '................',
];

const BOSS_ICE_0 = [
  '.....CCCCCC.....',
  '...CCWWWWWWCC...',
  '..CWWBBBBBBWWC..',
  '.CWBBDDDDDDBBWC.',
  '.CWBDRRBBDRRBWC.',
  '.CWBBDDDDDDBBWC.',
  '..CWWWWWWWWWWC..',
  '.CCCBBBBBBBBCCC.',
  'CCWCBCCCCCCBCWCC',
  'CCWCBBBBBBBBCWCC',
  '..CC.BBBBBB.CC..',
  '.....CC..CC.....',
  '....BBB..BBB....',
  '...DDDD..DDDD...',
];

const BOSS_ICE_1 = [
  '....CCCCCCCC....',
  '...CCWWWWWWCC...',
  '..CWWBBBBBBWWC..',
  '.CWBBDDDDDDBBWC.',
  '.CWBDRRBBDRRBWC.',
  '.CWBBDDDDDDBBWC.',
  '..CWWWWWWWWWWC..',
  'CCCCBBBBBBBBCCCC',
  'CCWCBCCCCCCBCWCC',
  '..CC.BBBBBB.CC..',
  '.....CC..CC.....',
  '....BBB..BBB....',
  '...DDDD..DDDD...',
  '................',
];

const BOSS_MEGA_0 = [
  '...YY......YY...',
  '...YYRRRRRRYY...',
  '..RRRRGGGGGRRR..',
  '.RRGGDDDDDDGGRR.',
  '.RRGDYYDDYYDGRR.',
  '.RRGGDDDDDDGGRR.',
  '..RRRRYYYYRRRR..',
  '.GGRRGGGGGGGRGG.',
  'GGGRRGGCCGGGRGGG',
  'GGGRRGGGGGGGRGGG',
  'DDD..RRRRRR..DDD',
  '....GGG..GGG....',
  '...RRRR..RRRR...',
  '..DDDDD..DDDDD..',
];

const BOSS_MEGA_1 = [
  '..YY........YY..',
  '...YYRRRRRRYY...',
  '..RRRRGGGGGRRR..',
  '.RRGGDDDDDDGGRR.',
  '.RRGDYYDDYYDGRR.',
  '.RRGGDDDDDDGGRR.',
  '..RRRRYYYYRRRR..',
  'GGGRRGGGGGGGRGGG',
  'GGGRRGGCCGGGRGGG',
  'DDD..GGGGGG..DDD',
  '.....RRRRRR.....',
  '....GGG..GGG....',
  '...RRRR..RRRR...',
  '..DDDDD..DDDDD..',
];

const BOSS_OCTOPUS_0 = [
  '....PPPPPPPP....',
  '..PPHHHHHHHHPP..',
  '.PPHPPPPPPPPHPP.',
  '.PPPPPPPPPPPPPP.',
  '.PPPWWPPPPWWPPP.',
  '.PPWYEPPPWYEPPP.',
  '.PPPWWPPPPWWPPP.',
  '..PPPPDDDDPPPP..',
  '..PPPPPDDPPPPP..',
  '.PP.PPP..PPP.PP.',
  'PP..PP....PP..PP',
  'P..PP..PP..PP..P',
  '...P...PP...P...',
  '.......PP.......',
];

const BOSS_OCTOPUS_1 = [
  '....PPPPPPPP....',
  '..PPHHHHHHHHPP..',
  '.PPHPPPPPPPPHPP.',
  '.PPPPPPPPPPPPPP.',
  '.PPPWWPPPPWWPPP.',
  '.PPWYEPPPWYEPPP.',
  '.PPPWWPPPPWWPPP.',
  '..PPPPDDDDPPPP..',
  '.PPPPPPDDPPPPPP.',
  'PP..PP.PP.PP..PP',
  '.P..PP.PP.PP..P.',
  '....P..PP..P....',
  '..PP........PP..',
  '..P..........P..',
];

const BOSS_DRAGON_0 = [
  'YY............YY',
  'OYY..RRRRRR..YYO',
  'OOYRRRRRRRRRRYOO',
  '.OORRRYYYYRRROO.',
  '..ORRYERRRYERO..',
  '..ORRRRRRRRRRO..',
  '...ORWWWWWWRO...',
  'RRRRRROYYORRRRRR',
  'RRROORROORROORRR',
  'OO..ORRRRRRO..OO',
  '....ORROORRO....',
  '...ORRO..ORRO...',
  '...DDDO..ODDD...',
  '................',
];

const BOSS_DRAGON_1 = [
  '....RRRRRRRR....',
  '...RRRRRRRRRR...',
  '..ORRRYYYYRRRO..',
  '..ORRYERRRYERO..',
  '..ORRRRRRRRRRO..',
  '...ORWWWWWWRO...',
  'OO..RROYYORR..OO',
  'RRRRRRROORRRRRRR',
  'RRROORRRRRROORRR',
  'OO..ORRRRRRO..OO',
  '...ORRO..ORRO...',
  '..ORRO....ORRO..',
  '..DDDO....ODDD..',
  '................',
];

const BOSS_BIRD_0 = [
  'CC....YYYY....CC',
  'CCC..YHHHHY..CCC',
  'CCCCYYYYYYYYCCCC',
  '.CCCYYEWWEYYCCC.',
  '..CCYYOOOOYYCC..',
  '...CYYYOOYYYC...',
  '....YYYYYYYY....',
  '...CYYYYYYYYC...',
  '..CCYYYYYYYYCC..',
  '.....YY..YY.....',
  '....OOO..OOO....',
  '....O.O..O.O....',
  '................',
  '................',
];

const BOSS_BIRD_1 = [
  '......YYYY......',
  '.....YHHHHY.....',
  '....YYYYYYYY....',
  '...CYYEWWEYYC...',
  '..CCYYOOOOYYCC..',
  '.CCCYYYOOYYYCCC.',
  'CCCCYYYYYYYYCCCC',
  'CCC.YYYYYYYY.CCC',
  'CC...YYYYYY...CC',
  '.....YY..YY.....',
  '....OOO..OOO....',
  '................',
  '................',
  '................',
];

const BOSS_CANDY_0 = [
  '.....Y.YY.Y.....',
  '.....YYYYYY.....',
  '....WWWWWWWW....',
  '...WWPPPPPPWW...',
  '..WWPPPPPPPPWW..',
  '..WPPWEYYEWPPW..',
  '..WPPWEEEEWPPW..',
  '..WPPPPPPPPPPW..',
  '.WWWWWWWWWWWWWW.',
  '.WCCCCCCCCCCCCW.',
  '.WCCYYCCCCYYCCW.',
  '..CCCCCCCCCCCC..',
  '...PPP....PPP...',
  '..DDDD....DDDD..',
];

const BOSS_CANDY_1 = [
  '....Y..YY..Y....',
  '.....YYYYYY.....',
  '....WWWWWWWW....',
  '...WWPPPPPPWW...',
  '..WWPPPPPPPPWW..',
  '..WPPWEYYEWPPW..',
  '..WPPWEEEEWPPW..',
  '..WPPPPPPPPPPW..',
  '.WWWWWWWWWWWWWW.',
  'WWCCCCCCCCCCCCWW',
  '.WCCYYCCCCYYCCW.',
  '..CCCCCCCCCCCC..',
  '..PPP......PPP..',
  '.DDDD......DDDD.',
];

const BOSS_UFO_0 = [
  '.....CCCCCC.....',
  '...CCWWWWWWCC...',
  '..CWWGGGGGGWWC..',
  '..CWGGEWWGEGWC..',
  '..CWGGGGGGGGWC..',
  '.SSSSSSSSSSSSSS.',
  'SSYYSSYYSSYYSSYY',
  'SSSSSSSSSSSSSSSS',
  '.DDDDDDDDDDDDDD.',
  '...CC......CC...',
  '..C..C....C..C..',
  '................',
  '................',
  '................',
];

const BOSS_UFO_1 = [
  '.....CCCCCC.....',
  '...CCWWWWWWCC...',
  '..CWWGGGGGGWWC..',
  '..CWGGEWWGEGWC..',
  '..CWGGGGGGGGWC..',
  '.SSSSSSSSSSSSSS.',
  'YYSSYYSSYYSSYYSS',
  'SSSSSSSSSSSSSSSS',
  '.DDDDDDDDDDDDDD.',
  '....CC....CC....',
  '...C..C..C..C...',
  '................',
  '................',
  '................',
];

const BOSS_KNIGHT_0 = [
  '..YY........YY..',
  '...YDDDDDDDDY...',
  '...DDDDDDDDDD...',
  '..DDSSSSSSSSDD..',
  '..DDSRRSSRRSDD..',
  '..DDSSSSSSSSDD..',
  '...DDDDDDDDDD...',
  '.PPDDDDYYDDDDPP.',
  'PPPDDDDDDDDDDPPP',
  'PP.DDDDDDDDDD.PP',
  '....DDD..DDD....',
  '...SSSS..SSSS...',
  '...DDDD..DDDD...',
  '..DDDDD..DDDDD..',
];

const BOSS_KNIGHT_1 = [
  '...Y........Y...',
  '...YDDDDDDDDY...',
  '...DDDDDDDDDD...',
  '..DDSSSSSSSSDD..',
  '..DDSRRSSRRSDD..',
  '..DDSSSSSSSSDD..',
  '...DDDDDDDDDD...',
  'PPPDDDDYYDDDDPPP',
  'PP.DDDDDDDDDD.PP',
  '....DDDDDDDD....',
  '...DDD....DDD...',
  '..SSSS....SSSS..',
  '..DDDD....DDDD..',
  '.DDDDD....DDDDD.',
];

const BOSS_TREX_0 = [
  '....GGGGGGGG....',
  '...GGGGGGGGGG...',
  '..GGGYEGGGGGGG..',
  '..GGGGGGGGGGGG..',
  '..GGWWWWWWWWGG..',
  '..GGGGGGGGGG....',
  '...GGGGYYYYGG...',
  '..GGGGYYYYYYGG..',
  '.GGGGGGYYYYGGGG.',
  'GG.GGGGGGGGGG...',
  '....GGGGGGGG....',
  '....GGG..GGG....',
  '...GGGG..GGGG...',
  '..WWGGG..WWGGG..',
];

const BOSS_TREX_1 = [
  '....GGGGGGGG....',
  '...GGGGGGGGGG...',
  '..GGGYEGGGGGGG..',
  '..GGGGGGGGGGGG..',
  '..GGWWWWWWWWGG..',
  '..GGGGGGGGGG....',
  '...GGGGYYYYGG...',
  '.GGGGGYYYYYYGG..',
  'GGGGGGGYYYYGGGG.',
  '...GGGGGGGGGG...',
  '....GGGGGGGG....',
  '...GGG....GGG...',
  '..GGGG....GGGG..',
  '.WWGGG....WWGGG.',
];

const BOSS_GHOST_0 = [
  '....LLLLLLLL....',
  '..LLWWWWWWWWLL..',
  '.LWWWWWWWWWWWWL.',
  '.LWWWWWLLWWWWWL.',
  '.LWWEEWWWWEEWWL.',
  '.LWWEEWWWWEEWWL.',
  '.LWWWWWWWWWWWWL.',
  '.LWWWWEEEEWWWWL.',
  '.LWWWWWWWWWWWWL.',
  '.LLWWWWWWWWWWLL.',
  '..LLWWWWWWWWLL..',
  '..LL.LL..LL.LL..',
  '..L...L..L...L..',
  '................',
];

const BOSS_GHOST_1 = [
  '....LLLLLLLL....',
  '..LLWWWWWWWWLL..',
  '.LWWWWWWWWWWWWL.',
  '.LWWWWWLLWWWWWL.',
  '.LWWEEWWWWEEWWL.',
  '.LWWEEWWWWEEWWL.',
  '.LWWWWWWWWWWWWL.',
  '.LWWWWEEEEWWWWL.',
  '.LWWWWWWWWWWWWL.',
  '.LLWWWWWWWWWWLL.',
  '..LLWWWWWWWWLL..',
  '...LL.LL.LL.LL..',
  '....L..L..L..L..',
  '................',
];

const BOSS_SHOGUN_0 = [
  '.YY..........YY.',
  '..YY..DDDD..YY..',
  '...YYDDDDDDYY...',
  '..DDDDDDDDDDDD..',
  '..DDDRRZZRRDDD..',
  '..DDDDDDDDDDDD..',
  '.RRDDYYYYYYDDRR.',
  'RRDDDDDDDDDDDDRR',
  'RR.DDDDYYDDDD.RR',
  '....DDDDDDDD....',
  '...RRRR..RRRR...',
  '...DDDD..DDDD...',
  '..DDDDD..DDDDD..',
  '................',
];

const BOSS_SHOGUN_1 = [
  '..YY........YY..',
  '...YY.DDDD.YY...',
  '...YYDDDDDDYY...',
  '..DDDDDDDDDDDD..',
  '..DDDRRZZRRDDD..',
  '..DDDDDDDDDDDD..',
  'RRRDDYYYYYYDDRRR',
  'RR.DDDDDDDDDD.RR',
  '....DDDDDDDD....',
  '...RRRR..RRRR...',
  '..DDDD....DDDD..',
  '.DDDDD....DDDDD.',
  '................',
  '................',
];

const BOSS_BEAR_0 = [
  '..BB........BB..',
  '.BBBB..BB..BBBB.',
  '..BBBBBBBBBBBB..',
  '.BBBBCCCCCCBBBB.',
  '.BBBCWCCCCWCBBB.',
  '.BBBBCCEECCBBBB.',
  '..BBBBBBBBBBBB..',
  '.SSBBYYYYYYBBSS.',
  'SSSBBBBBBBBBBSSS',
  'SS.BBBYYYYBBB.SS',
  '....BBBBBBBB....',
  '...BBB....BBB...',
  '..SSSS....SSSS..',
  '................',
];

const BOSS_BEAR_1 = [
  '..BB........BB..',
  '.BBBB..BB..BBBB.',
  '..BBBBBBBBBBBB..',
  '.BBBBCCCCCCBBBB.',
  '.BBBCWCCCCWCBBB.',
  '.BBBBCCEECCBBBB.',
  '..BBBBBBBBBBBB..',
  'SSSBBYYYYYYBBSSS',
  'SS.BBBBBBBBBB.SS',
  '....BBYYYYBB....',
  '...BBB....BBB...',
  '..SSSS....SSSS..',
  '................',
  '................',
];

const BOSS_SHARK_0 = [
  '....DDDDDDDD....',
  '..DDYYYYYYYYDD..',
  '...DDDDDDDDDD...',
  '..BBBBBBBBBBBB..',
  '.BBBBWBBBBWBBBB.',
  '.BBBBEBBBBEBBBB.',
  '.BBBBWWWWWWBBBB.',
  '..BBBBBBBBBBBB..',
  '.RRBBBBWWBBBBRR.',
  'RRRBBBBWWBBBBRRR',
  '....BBBBBBBB....',
  '...BBB....BBB...',
  '..DDDD....DDDD..',
  '................',
];

const BOSS_SHARK_1 = [
  '....DDDDDDDD....',
  '..DDYYYYYYYYDD..',
  '...DDDDDDDDDD...',
  '..BBBBBBBBBBBB..',
  '.BBBBWBBBBWBBBB.',
  '.BBBBEBBBBEBBBB.',
  '.BBBBWWWWWWBBBB.',
  'RRRBBBBBBBBBBBBB',
  'RR.BBBBWWBBBB.RR',
  '....BBBBBBBB....',
  '..BBB......BBB..',
  '.DDDD......DDDD.',
  '................',
  '................',
];

const BOSS_PHOENIX_0 = [
  'PP....CCCC....PP',
  'PPP..CWWWWC..PPP',
  'PPPPCCCCCCCCPPPP',
  '.PPPCCEYYECCPPP.',
  '..PPCCYYYYCCPP..',
  '...PCCCCCCCCP...',
  '....CCCCCCCC....',
  '...PCCCCCCCCP...',
  '..PPCCWWWWCCPP..',
  '.....CC..CC.....',
  '....YYY..YYY....',
  '................',
  '................',
  '................',
];

const BOSS_PHOENIX_1 = [
  '......CCCC......',
  '.....CWWWWC.....',
  '....CCCCCCCC....',
  '...PCCEYYECCP...',
  '..PPCCYYYYCCPP..',
  '.PPPCCCCCCCCPPP.',
  'PPPPCCCCCCCCPPPP',
  'PPP.CCCCCCCC.PPP',
  'PP...CCWWCC...PP',
  '.....CC..CC.....',
  '....YYY..YYY....',
  '................',
  '................',
  '................',
];

export function getBossSprite(bossId, frame = 0, flipX = false, scale = 6) {
  if (bossId === 'shadow_shogun') {
    const palette = {
      Y: '#ffd24c',
      D: '#1e1b33',
      R: '#e63946',
      Z: '#1a1f36',
    };
    return getSprite(`boss_shogun_${frame % 2}`, frame % 2 === 0 ? BOSS_SHOGUN_0 : BOSS_SHOGUN_1, palette, scale, flipX);
  }
  if (bossId === 'mecha_bear') {
    const palette = {
      B: '#a4683b',
      C: '#f4d3a1',
      W: '#4cc9f0',
      E: '#1a1f36',
      Y: '#ffd166',
      S: '#8d9cb8',
    };
    return getSprite(`boss_bear_${frame % 2}`, frame % 2 === 0 ? BOSS_BEAR_0 : BOSS_BEAR_1, palette, scale, flipX);
  }
  if (bossId === 'captain_shark') {
    const palette = {
      D: '#1d2436',
      Y: '#ffd24c',
      B: '#3a86ff',
      W: '#ffffff',
      E: '#1a1f36',
      R: '#e63946',
    };
    return getSprite(`boss_shark_${frame % 2}`, frame % 2 === 0 ? BOSS_SHARK_0 : BOSS_SHARK_1, palette, scale, flipX);
  }
  if (bossId === 'crystal_phoenix') {
    const palette = {
      P: '#f72585',
      C: '#4cc9f0',
      W: '#e0fbff',
      Y: '#ffd24c',
      E: '#1a1f36',
    };
    return getSprite(`boss_phoenix_${frame % 2}`, frame % 2 === 0 ? BOSS_PHOENIX_0 : BOSS_PHOENIX_1, palette, scale, flipX);
  }
  if (bossId === 'alien_ufo') {
    const palette = {
      C: '#4cc9f0',
      W: '#e0fbff',
      G: '#45d17a',
      E: '#1a1f36',
      S: '#9fb0cc',
      D: '#495057',
      Y: '#ffd24c',
    };
    return getSprite(`boss_ufo_${frame % 2}`, frame % 2 === 0 ? BOSS_UFO_0 : BOSS_UFO_1, palette, scale, flipX);
  }
  if (bossId === 'dark_knight') {
    const palette = {
      Y: '#ffd24c',
      D: '#2b2442',
      S: '#8d99ae',
      R: '#ff4d6d',
      P: '#7209b7',
    };
    return getSprite(`boss_knight_${frame % 2}`, frame % 2 === 0 ? BOSS_KNIGHT_0 : BOSS_KNIGHT_1, palette, scale, flipX);
  }
  if (bossId === 'trex_king') {
    const palette = {
      G: '#2d8a47',
      Y: '#ffd166',
      E: '#e63946',
      W: '#ffffff',
    };
    return getSprite(`boss_trex_${frame % 2}`, frame % 2 === 0 ? BOSS_TREX_0 : BOSS_TREX_1, palette, scale, flipX);
  }
  if (bossId === 'phantom_ghost') {
    const palette = {
      L: '#c77dff',
      W: '#f5ebff',
      E: '#1a1f36',
    };
    return getSprite(`boss_ghost_${frame % 2}`, frame % 2 === 0 ? BOSS_GHOST_0 : BOSS_GHOST_1, palette, scale, flipX);
  }
  if (bossId === 'candy_king') {
    const palette = {
      Y: '#ffd24c',
      W: '#ffffff',
      P: '#ff5d9e',
      C: '#c98a52',
      D: '#8a4f24',
      E: '#1a1f36',
    };
    return getSprite(`boss_candy_${frame % 2}`, frame % 2 === 0 ? BOSS_CANDY_0 : BOSS_CANDY_1, palette, scale, flipX);
  }
  if (bossId === 'giant_octopus') {
    const palette = {
      P: '#9b5de5',
      H: '#d0a2ff',
      D: '#5a189a',
      W: '#ffffff',
      Y: '#ffd166',
      E: '#1a1f36',
    };
    return getSprite(`boss_octopus_${frame % 2}`, frame % 2 === 0 ? BOSS_OCTOPUS_0 : BOSS_OCTOPUS_1, palette, scale, flipX);
  }
  if (bossId === 'fire_dragon') {
    const palette = {
      R: '#e63946',
      O: '#ff6d00',
      Y: '#ffd166',
      E: '#1a1f36',
      W: '#ffffff',
      D: '#7a1220',
    };
    return getSprite(`boss_dragon_${frame % 2}`, frame % 2 === 0 ? BOSS_DRAGON_0 : BOSS_DRAGON_1, palette, scale, flipX);
  }
  if (bossId === 'thunder_bird') {
    const palette = {
      Y: '#ffd24c',
      H: '#fff3a8',
      C: '#4cc9f0',
      O: '#ff8c2b',
      W: '#ffffff',
      E: '#1a1f36',
    };
    return getSprite(`boss_bird_${frame % 2}`, frame % 2 === 0 ? BOSS_BIRD_0 : BOSS_BIRD_1, palette, scale, flipX);
  }
  if (bossId === 'rock_golem') {
    const palette = {
      G: '#8d99ae',
      L: '#cbd5e1',
      B: '#5c677d',
      D: '#33415c',
      O: '#1e293b',
      Y: '#ffb703',
    };
    return getSprite(`boss_rock_${frame % 2}`, frame % 2 === 0 ? BOSS_ROCK_0 : BOSS_ROCK_1, palette, scale, flipX);
  }
  if (bossId === 'ice_machine') {
    const palette = {
      C: '#4cc9f0',
      W: '#eef8ff',
      B: '#3a86ff',
      D: '#1d3557',
      R: '#ff4d6d',
    };
    return getSprite(`boss_ice_${frame % 2}`, frame % 2 === 0 ? BOSS_ICE_0 : BOSS_ICE_1, palette, scale, flipX);
  }
  if (bossId === 'mega_robot') {
    const palette = {
      R: '#e63946',
      Y: '#ffd166',
      G: '#495057',
      D: '#1a1f36',
      C: '#4cc9f0',
    };
    return getSprite(`boss_mega_${frame % 2}`, frame % 2 === 0 ? BOSS_MEGA_0 : BOSS_MEGA_1, palette, scale, flipX);
  }

  const palette = {
    L: '#7ae582',
    G: '#2d6a4f',
    B: '#6f4e37',
    Y: '#ffd166',
    E: '#e63946',
    W: '#e9f5db',
  };
  const grid = frame % 2 === 0 ? BOSS_FOREST_0 : BOSS_FOREST_1;
  return getSprite(`boss_${bossId}_${frame % 2}`, grid, palette, scale, flipX);
}

// --- Objects ---
const COIN_GRID = [
  '..YYYY..',
  '.YHHHHY.',
  'YHYWWYHY',
  'YHYWWYHY',
  'YHYWWYHY',
  '.YDDDDY.',
  '..DDDD..',
];

const KEY_GRID = [
  '..YYYY..',
  '.Y....Y.',
  '.Y....Y.',
  '..YYYY..',
  '...YY...',
  '...YY...',
  '...YYYY.',
  '...YY...',
  '...YYYY.',
];

export function getCoinSprite(scale = 3) {
  return getSprite(
    'obj_coin',
    COIN_GRID,
    { Y: '#f2b705', H: '#ffe66d', W: '#fff9cc', D: '#b57b00' },
    scale,
    false
  );
}

export function getKeySprite(scale = 3) {
  return getSprite('obj_key', KEY_GRID, { Y: '#ffd24c' }, scale, false);
}
