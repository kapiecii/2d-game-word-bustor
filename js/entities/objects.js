import { CONFIG } from '../config.js';
import { getCoinSprite, getKeySprite } from '../render/sprites.js';

export class Bullet {
  constructor(x, y, vx, vy, isPlayer = true, charged = false, hyper = false, options = {}) {
    this.x = x;
    this.y = y;
    this.baseY = y;
    this.vx = vx;
    this.vy = vy;
    this.isPlayer = isPlayer;
    this.charged = charged;
    this.hyper = hyper;
    this.style = options.style || 'normal';
    this.piercing = Boolean(options.piercing || charged);
    this.wavePhase = options.wavePhase || 0;
    this.owner = options.owner || null;
    this.cardSuit = options.cardSuit || '♠';
    this.initialDir = Math.sign(vx) || 1;
    this.reversed = false;
    this.yoyoPhase = 0; // 0: out, 1: sleep, 2: return
    this.yoyoSleepTimer = 0.22;
    this.age = 0;

    if (this.style === 'laser') {
      this.w = 34;
      this.h = 6;
    } else if (this.style === 'rainbow') {
      this.w = 52;
      this.h = 14;
    } else if (this.style === 'thunder') {
      this.w = 58;
      this.h = 14;
    } else if (this.style === 'meteor') {
      this.w = 24;
      this.h = 24;
    } else if (this.style === 'ice') {
      this.w = 18;
      this.h = 12;
    } else if (this.style === 'shuriken') {
      this.w = 16;
      this.h = 16;
    } else if (this.style === 'paper_plane') {
      this.w = 24;
      this.h = 14;
    } else if (this.style === 'soccer') {
      this.w = 20;
      this.h = 20;
    } else if (this.style === 'yoyo') {
      this.w = 20;
      this.h = 20;
    } else if (this.style === 'rubik') {
      this.w = 22;
      this.h = 22;
    } else if (this.style === 'cards') {
      this.w = 16;
      this.h = 20;
    } else if (this.style === 'fireball') {
      this.w = 20;
      this.h = 20;
    } else if (this.style === 'boomerang') {
      this.w = 20;
      this.h = 20;
    } else if (this.style === 'homing') {
      this.w = 18;
      this.h = 18;
    } else if (this.style === 'bounce') {
      this.w = 14;
      this.h = 14;
    } else if (this.style === 'wave') {
      this.w = 14;
      this.h = 10;
    } else {
      this.w = hyper ? 38 : charged ? 28 : 12;
      this.h = hyper ? 24 : charged ? 18 : 8;
    }

    this.damage =
      options.damage ??
      (hyper
        ? CONFIG.CHARGE_BULLET_DAMAGE + 1
        : charged
        ? CONFIG.CHARGE_BULLET_DAMAGE
        : CONFIG.NORMAL_BULLET_DAMAGE);
    this.alive = true;
    this.life = options.life || 2.2;
    this.hitIds = new Set();
  }

  update(dt, targets = []) {
    this.age += dt;

    if (this.style === 'boomerang') {
      this.vx -= this.initialDir * 980 * dt;
      if (!this.reversed && Math.sign(this.vx) !== this.initialDir) {
        this.reversed = true;
        this.hitIds.clear(); // Allow hitting enemies again on return!
      }
      this.x += this.vx * dt;
      this.y += this.vy * dt;
    } else if (this.style === 'homing' && targets.length > 0) {
      let nearest = null;
      let bestDist = Infinity;
      const bx = this.x + this.w / 2;
      const by = this.y + this.h / 2;
      for (const t of targets) {
        const tx = t.x + t.w / 2;
        const ty = t.y + t.h / 2;
        const d = Math.hypot(tx - bx, ty - by);
        if (d < bestDist && d < 420) {
          bestDist = d;
          nearest = { tx, ty };
        }
      }
      if (nearest) {
        const desiredAngle = Math.atan2(nearest.ty - by, nearest.tx - bx);
        const speed = Math.max(340, Math.hypot(this.vx, this.vy));
        const curAngle = Math.atan2(this.vy, this.vx);
        let diff = desiredAngle - curAngle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        const turn = Math.max(-dt * 3.4, Math.min(dt * 3.4, diff));
        const nextAngle = curAngle + turn;
        this.vx = Math.cos(nextAngle) * speed;
        this.vy = Math.sin(nextAngle) * speed;
      }
      this.x += this.vx * dt;
      this.y += this.vy * dt;
    } else if (this.style === 'wave') {
      this.x += this.vx * dt;
      this.y = this.baseY + Math.sin(this.age * 16 + this.wavePhase) * 28;
    } else if (this.style === 'bounce') {
      this.x += this.vx * dt;
      this.vy += 1250 * dt;
      this.y += this.vy * dt;
      if (this.y + this.h >= CONFIG.GROUND_Y) {
        this.y = CONFIG.GROUND_Y - this.h;
        this.vy = -380;
      }
    } else if (this.style === 'meteor') {
      this.x += this.vx * dt;
      this.vy += 950 * dt;
      this.y += this.vy * dt;
      if (this.y + this.h >= CONFIG.GROUND_Y) {
        this.alive = false;
      }
    } else if (this.style === 'paper_plane') {
      this.x += this.vx * dt;
      this.y = this.baseY + Math.sin(this.age * 6) * 16 - this.age * 10;
    } else if (this.style === 'soccer') {
      this.x += this.vx * dt;
      this.vy += 1150 * dt;
      this.y += this.vy * dt;
      if (this.y + this.h >= CONFIG.GROUND_Y) {
        this.y = CONFIG.GROUND_Y - this.h;
        this.vy = -440;
      }
    } else if (this.style === 'yoyo') {
      const anchorX = this.owner ? this.owner.x + this.owner.w / 2 : this.x;
      const anchorY = this.owner ? this.owner.y + 22 : this.baseY;
      if (this.yoyoPhase === 0) {
        this.x += this.vx * dt;
        this.y += (anchorY - this.h / 2 - this.y) * Math.min(1, dt * 6);
        if (Math.abs(this.x - anchorX) >= 270 || this.age >= 0.42) {
          this.yoyoPhase = 1;
        }
      } else if (this.yoyoPhase === 1) {
        this.yoyoSleepTimer -= dt;
        this.y = anchorY - this.h / 2 + Math.sin(this.age * 28) * 3;
        if (this.yoyoSleepTimer <= 0) {
          this.yoyoPhase = 2;
          this.reversed = true;
          this.hitIds.clear(); // Allow double-hit on snap-back!
        }
      } else {
        const dx = anchorX - (this.x + this.w / 2);
        const dy = anchorY - (this.y + this.h / 2);
        const dist = Math.hypot(dx, dy);
        if (dist < 24) {
          this.alive = false;
        } else {
          const retSpeed = 760;
          this.x += (dx / dist) * retSpeed * dt;
          this.y += (dy / dist) * retSpeed * dt;
        }
      }
    } else if (this.style === 'rubik') {
      this.x += this.vx * dt;
      this.vy += 820 * dt;
      this.y += this.vy * dt;
      if (this.y + this.h >= CONFIG.GROUND_Y) {
        this.y = CONFIG.GROUND_Y - this.h;
        this.vy = -340;
      }
    } else {
      this.x += this.vx * dt;
      this.y += this.vy * dt;
    }

    this.life -= dt;
    if (this.life <= 0) this.alive = false;
  }

  draw(ctx, cameraX) {
    if (!this.alive) return;
    const sx = Math.floor(this.x - cameraX);
    const sy = Math.floor(this.y);

    if (this.isPlayer) {
      if (this.charged) {
        ctx.fillStyle = '#ff9f1c';
        ctx.fillRect(sx - 2, sy - 2, this.w + 4, this.h + 4);
        ctx.fillStyle = '#ffe66d';
        ctx.fillRect(sx + 2, sy + 2, this.w - 4, this.h - 4);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(sx + 6, sy + 5, this.w - 12, this.h - 10);
      } else if (this.style === 'laser') {
        ctx.fillStyle = '#00bbf9';
        ctx.fillRect(sx, sy - 1, this.w, this.h + 2);
        ctx.fillStyle = '#e0fbff';
        ctx.fillRect(sx + 2, sy + 1, this.w - 4, this.h - 2);
      } else if (this.style === 'rainbow') {
        const stripes = ['#ff4d6d', '#ff9f1c', '#ffd24c', '#45d17a', '#4cc9f0', '#9b5de5'];
        const sh = Math.max(2, Math.floor(this.h / stripes.length));
        stripes.forEach((col, i) => {
          ctx.fillStyle = col;
          ctx.fillRect(sx, sy + i * sh, this.w, sh + 1);
        });
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.fillRect(sx + 4, sy + Math.floor(this.h / 2) - 2, this.w - 8, 4);
      } else if (this.style === 'fireball') {
        const cx = sx + this.w / 2;
        const cy = sy + this.h / 2;
        ctx.fillStyle = '#e85d04';
        ctx.beginPath();
        ctx.arc(cx, cy, this.w / 2 + 1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.arc(cx, cy, this.w / 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx - 2, cy - 2, 3, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.style === 'boomerang') {
        const cx = sx + this.w / 2;
        const cy = sy + this.h / 2;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(this.age * 16);
        ctx.strokeStyle = '#00b4d8';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(0, 0, 8, -Math.PI * 0.75, Math.PI * 0.25);
        ctx.stroke();
        ctx.strokeStyle = '#caf0f8';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      } else if (this.style === 'homing') {
        drawStarShape(ctx, sx + this.w / 2, sy + this.h / 2, 9, 4, '#ffd166', '#ffffff');
      } else if (this.style === 'ice') {
        ctx.fillStyle = '#72d4ff';
        ctx.beginPath();
        ctx.moveTo(sx, sy + this.h / 2);
        ctx.lineTo(sx + this.w / 2, sy);
        ctx.lineTo(sx + this.w, sy + this.h / 2);
        ctx.lineTo(sx + this.w / 2, sy + this.h);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(sx + 5, sy + 4, this.w - 10, 4);
      } else if (this.style === 'shuriken') {
        const cx = sx + this.w / 2;
        const cy = sy + this.h / 2;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(this.age * 24);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(-7, -2, 14, 4);
        ctx.fillRect(-2, -7, 4, 14);
        ctx.fillStyle = '#1a1f36';
        ctx.fillRect(-2, -2, 4, 4);
        ctx.restore();
      } else if (this.style === 'thunder') {
        ctx.save();
        ctx.strokeStyle = '#ffd24c';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(sx, sy + this.h / 2);
        ctx.lineTo(sx + 14, sy + 2);
        ctx.lineTo(sx + 28, sy + this.h - 2);
        ctx.lineTo(sx + 44, sy + 2);
        ctx.lineTo(sx + this.w, sy + this.h / 2);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      } else if (this.style === 'meteor') {
        const cx = sx + this.w / 2;
        const cy = sy + this.h / 2;
        ctx.fillStyle = '#9d0208';
        ctx.beginPath();
        ctx.arc(cx, cy, this.w / 2 + 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ff6d00';
        ctx.beginPath();
        ctx.arc(cx, cy, this.w / 2 - 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffd24c';
        ctx.beginPath();
        ctx.arc(cx - 2, cy - 2, 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.style === 'paper_plane') {
        const dir = this.initialDir;
        const cx = sx + this.w / 2;
        const cy = sy + this.h / 2;
        ctx.save();
        ctx.translate(cx, cy);
        if (dir < 0) ctx.scale(-1, 1);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(12, 0);
        ctx.lineTo(-12, -7);
        ctx.lineTo(-7, 0);
        ctx.lineTo(-12, 7);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#4cc9f0';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        // Center fold line
        ctx.beginPath();
        ctx.moveTo(-7, 0);
        ctx.lineTo(12, 0);
        ctx.strokeStyle = '#9fb0cc';
        ctx.stroke();
        ctx.restore();
      } else if (this.style === 'soccer') {
        const cx = sx + this.w / 2;
        const cy = sy + this.h / 2;
        const r = this.w / 2;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(this.age * 14 * this.initialDir);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1a1f36';
        ctx.lineWidth = 2;
        ctx.stroke();
        // Classic soccer pentagon patches
        ctx.fillStyle = '#1a1f36';
        ctx.fillRect(-3, -3, 6, 6);
        ctx.fillRect(-2, -r + 1, 4, 3);
        ctx.fillRect(-2, r - 4, 4, 3);
        ctx.fillRect(-r + 1, -2, 3, 4);
        ctx.fillRect(r - 4, -2, 3, 4);
        ctx.restore();
      } else if (this.style === 'yoyo') {
        const cx = sx + this.w / 2;
        const cy = sy + this.h / 2;
        // String attached to hero's hand
        if (this.owner) {
          const hx = Math.floor(this.owner.x + this.owner.w / 2 - cameraX);
          const hy = Math.floor(this.owner.y + 22);
          ctx.save();
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(hx, hy);
          ctx.lineTo(cx, cy);
          ctx.stroke();
          ctx.restore();
        }
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(this.age * 24 * this.initialDir);
        ctx.fillStyle = '#e63946';
        ctx.beginPath();
        ctx.arc(0, 0, this.w / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        // Inner golden ring & star cross
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-7, -1, 14, 2);
        ctx.fillRect(-1, -7, 2, 14);
        ctx.restore();
      } else if (this.style === 'rubik') {
        const cx = sx + this.w / 2;
        const cy = sy + this.h / 2;
        const size = this.w;
        const half = size / 2;
        const cell = size / 3;
        const colors = [
          '#e63946', '#ffd166', '#2ec4b6',
          '#3a86ff', '#ffffff', '#ff8c2b',
          '#45d17a', '#e63946', '#ffd166',
        ];
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(this.age * 10 * this.initialDir);
        ctx.fillStyle = '#111626';
        ctx.fillRect(-half - 1, -half - 1, size + 2, size + 2);
        for (let row = 0; row < 3; row++) {
          for (let col = 0; col < 3; col++) {
            ctx.fillStyle = colors[row * 3 + col];
            ctx.fillRect(
              -half + col * cell + 1,
              -half + row * cell + 1,
              cell - 2,
              cell - 2
            );
          }
        }
        ctx.restore();
      } else if (this.style === 'cards') {
        const cx = sx + this.w / 2;
        const cy = sy + this.h / 2;
        const isRed = this.cardSuit === '♥' || this.cardSuit === '♦';
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(this.age * 18 * this.initialDir);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-7, -9, 14, 18);
        ctx.strokeStyle = '#1a1f36';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-7, -9, 14, 18);
        ctx.fillStyle = isRed ? '#e63946' : '#1a1f36';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.cardSuit, 0, 1);
        ctx.restore();
      } else if (this.style === 'wave') {
        ctx.fillStyle = '#f15bb5';
        ctx.fillRect(sx, sy, this.w, this.h);
        ctx.fillStyle = '#ffe5f4';
        ctx.fillRect(sx + 3, sy + 2, this.w - 6, this.h - 4);
      } else if (this.style === 'bounce') {
        ctx.fillStyle = '#38b000';
        ctx.beginPath();
        ctx.arc(sx + this.w / 2, sy + this.h / 2, this.w / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ccff90';
        ctx.beginPath();
        ctx.arc(sx + this.w / 2 - 2, sy + this.h / 2 - 2, this.w / 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#4cc9f0';
        ctx.fillRect(sx, sy, this.w, this.h);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(sx + 2, sy + 2, this.w - 4, this.h - 4);
      }
    } else {
      ctx.fillStyle = '#ff4d6d';
      ctx.beginPath();
      ctx.arc(sx + this.w / 2, sy + this.h / 2, this.w / 2 + 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffe5ec';
      ctx.beginPath();
      ctx.arc(sx + this.w / 2, sy + this.h / 2, this.w / 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export class FloatingText {
  constructor(text, x, y, color = '#ffffff') {
    this.text = text;
    this.x = x;
    this.y = y;
    this.color = color;
    this.life = CONFIG.FLOATING_TEXT_SECONDS;
    this.maxLife = CONFIG.FLOATING_TEXT_SECONDS;
  }

  update(dt) {
    this.y -= 34 * dt;
    this.life -= dt;
  }

  get alive() {
    return this.life > 0;
  }

  draw(ctx, cameraX) {
    if (!this.alive) return;
    const alpha = Math.min(1, this.life / 0.45);
    const sx = Math.floor(this.x - cameraX);
    const sy = Math.floor(this.y);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '900 18px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(12, 18, 34, 0.9)';
    ctx.strokeText(this.text, sx, sy);
    ctx.fillStyle = this.color;
    ctx.fillText(this.text, sx, sy);
    ctx.restore();
  }
}

export class Particle {
  constructor(x, y, vx, vy, color, size = 5, life = 0.45) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.size = size;
    this.life = life;
    this.maxLife = life;
  }

  update(dt) {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.vy += 420 * dt;
    this.life -= dt;
  }

  get alive() {
    return this.life > 0;
  }

  draw(ctx, cameraX) {
    if (!this.alive) return;
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.life / this.maxLife);
    ctx.fillStyle = this.color;
    ctx.fillRect(Math.floor(this.x - cameraX), Math.floor(this.y), this.size, this.size);
    ctx.restore();
  }
}

const COLOR_MAP = {
  red: { fill: '#f24b59', light: '#ff9aa2', dark: '#9e1c28' },
  blue: { fill: '#3a86ff', light: '#90c2ff', dark: '#1b498a' },
  green: { fill: '#45d17a', light: '#98f5b8', dark: '#1e7a43' },
  yellow: { fill: '#ffd24c', light: '#fff2a6', dark: '#b58300' },
};

export function drawWorldObjects(ctx, objects, cameraX, time) {
  const coinSprite = getCoinSprite(3);
  const keySprite = getKeySprite(3);

  for (const obj of objects) {
    if (obj.collected || obj.broken) continue;
    const sx = Math.floor(obj.x - cameraX);
    const sy = Math.floor(obj.y);

    if (obj.type === 'coin') {
      const bob = Math.sin(time * 5 + obj.x * 0.05) * 3;
      ctx.drawImage(coinSprite, sx, sy + bob);
    } else if (obj.type === 'key') {
      const bob = Math.sin(time * 4.5) * 4;
      ctx.drawImage(keySprite, sx, sy + bob);
      drawObjectLabel(ctx, 'KEY', sx + obj.w / 2, sy - 6 + bob);
    } else if (obj.type === 'star') {
      const bob = Math.sin(time * 5 + obj.x * 0.03) * 4;
      const c = COLOR_MAP[obj.color] || COLOR_MAP.yellow;
      drawStarShape(ctx, sx + obj.w / 2, sy + obj.h / 2 + bob, 14, 6, c.fill, c.light);
      drawObjectLabel(ctx, `${(obj.color || 'star').toUpperCase()} STAR`, sx + obj.w / 2, sy - 8 + bob);
    } else if (obj.type === 'switch') {
      const c = COLOR_MAP[obj.color] || COLOR_MAP.green;
      ctx.fillStyle = '#2d374c';
      ctx.fillRect(sx, sy, obj.w, obj.h);
      ctx.strokeStyle = '#9fb0cc';
      ctx.lineWidth = 2;
      ctx.strokeRect(sx + 1, sy + 1, obj.w - 2, obj.h - 2);

      // Colored button core
      ctx.fillStyle = obj.activated ? '#ffffff' : c.fill;
      ctx.fillRect(sx + 6, sy + 6, obj.w - 12, obj.h - 12);
      ctx.fillStyle = c.light;
      ctx.fillRect(sx + 9, sy + 9, obj.w - 18, 6);

      const label = obj.label || `${(obj.color || '').toUpperCase()} SWITCH`;
      drawObjectLabel(ctx, label.trim(), sx + obj.w / 2, sy - 6);
    } else if (obj.type === 'shape_target') {
      const c = COLOR_MAP[obj.color] || COLOR_MAP.blue;
      ctx.fillStyle = obj.activated ? '#45d17a' : '#1b2640';
      ctx.fillRect(sx, sy, obj.w, obj.h);
      ctx.strokeStyle = '#9fb0cc';
      ctx.lineWidth = 2;
      ctx.strokeRect(sx + 1, sy + 1, obj.w - 2, obj.h - 2);

      const cx = sx + obj.w / 2;
      const cy = sy + obj.h / 2;
      ctx.fillStyle = obj.activated ? '#ffffff' : c.fill;
      if (obj.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(cx, cy, obj.w * 0.32, 0, Math.PI * 2);
        ctx.fill();
      } else if (obj.shape === 'square') {
        const s = obj.w * 0.54;
        ctx.fillRect(cx - s / 2, cy - s / 2, s, s);
      } else if (obj.shape === 'triangle') {
        const r = obj.w * 0.34;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r);
        ctx.lineTo(cx + r, cy + r * 0.85);
        ctx.lineTo(cx - r, cy + r * 0.85);
        ctx.closePath();
        ctx.fill();
      }
      drawObjectLabel(ctx, (obj.shape || 'SHAPE').toUpperCase(), cx, sy - 6);
    } else if (obj.type === 'number_target') {
      ctx.fillStyle = obj.activated ? '#45d17a' : '#24345a';
      ctx.fillRect(sx, sy, obj.w, obj.h);
      ctx.strokeStyle = obj.activated ? '#98f5b8' : '#ffd24c';
      ctx.lineWidth = 3;
      ctx.strokeRect(sx + 1.5, sy + 1.5, obj.w - 3, obj.h - 3);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 22px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(obj.num ?? ''), sx + obj.w / 2, sy + obj.h / 2 + 1);
      ctx.textBaseline = 'alphabetic';
    } else if (obj.type === 'letter_target') {
      ctx.fillStyle = obj.activated ? '#45d17a' : '#31245a';
      ctx.fillRect(sx, sy, obj.w, obj.h);
      ctx.strokeStyle = obj.activated ? '#98f5b8' : '#ff9ec7';
      ctx.lineWidth = 3;
      ctx.strokeRect(sx + 1.5, sy + 1.5, obj.w - 3, obj.h - 3);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 22px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(obj.letter ?? ''), sx + obj.w / 2, sy + obj.h / 2 + 1);
      ctx.textBaseline = 'alphabetic';
    } else if (obj.type === 'word_target') {
      // Picture-only target (no English text label so player matches Buddy's English word to the icon!)
      ctx.fillStyle = obj.activated ? '#45d17a' : '#1b2b48';
      ctx.fillRect(sx, sy, obj.w, obj.h);
      ctx.strokeStyle = obj.activated ? '#98f5b8' : '#4cc9f0';
      ctx.lineWidth = 3;
      ctx.strokeRect(sx + 1.5, sy + 1.5, obj.w - 3, obj.h - 3);
      ctx.font = '26px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(obj.icon || '?', sx + obj.w / 2, sy + obj.h / 2 + 2);
      ctx.textBaseline = 'alphabetic';
    } else if (obj.type === 'choice_target') {
      ctx.fillStyle = obj.activated ? '#45d17a' : '#213257';
      ctx.fillRect(sx, sy, obj.w, obj.h);
      ctx.strokeStyle = obj.activated ? '#98f5b8' : '#ffd24c';
      ctx.lineWidth = 3;
      ctx.strokeRect(sx + 1.5, sy + 1.5, obj.w - 3, obj.h - 3);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 15px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(obj.label || '').toUpperCase(), sx + obj.w / 2, sy + obj.h / 2 + 1);
      ctx.textBaseline = 'alphabetic';
    } else if (obj.type === 'box') {
      ctx.fillStyle = '#b07232';
      ctx.fillRect(sx, sy, obj.w, obj.h);
      ctx.strokeStyle = '#6b3e14';
      ctx.lineWidth = 3;
      ctx.strokeRect(sx + 1.5, sy + 1.5, obj.w - 3, obj.h - 3);
      ctx.beginPath();
      ctx.moveTo(sx + 4, sy + 4);
      ctx.lineTo(sx + obj.w - 4, sy + obj.h - 4);
      ctx.moveTo(sx + obj.w - 4, sy + 4);
      ctx.lineTo(sx + 4, sy + obj.h - 4);
      ctx.stroke();
      drawObjectLabel(ctx, obj.label || 'BOX', sx + obj.w / 2, sy - 6);
    } else if (obj.type === 'cactus') {
      ctx.fillStyle = '#2f8f46';
      ctx.fillRect(sx + 10, sy, obj.w - 20, obj.h);
      ctx.fillRect(sx, sy + 14, 10, 10);
      ctx.fillRect(sx, sy + 6, 8, 16);
      ctx.fillRect(sx + obj.w - 10, sy + 20, 10, 10);
      ctx.fillRect(sx + obj.w - 8, sy + 10, 8, 18);
      ctx.fillStyle = '#6ee06b';
      ctx.fillRect(sx + 14, sy + 6, 4, obj.h - 12);
      drawObjectLabel(ctx, 'CACTUS', sx + obj.w / 2, sy - 6);
    } else if (obj.type === 'tree') {
      const trunkW = 24;
      const trunkX = sx + Math.floor((obj.w - trunkW) / 2);
      ctx.fillStyle = '#754624';
      ctx.fillRect(trunkX, sy + 20, trunkW, CONFIG.GROUND_Y - (sy + 20));
      ctx.fillStyle = '#2d8a47';
      ctx.fillRect(sx, sy, obj.w, obj.h);
      ctx.fillStyle = '#52c46c';
      ctx.fillRect(sx + 4, sy + 2, obj.w - 8, 8);
      drawObjectLabel(ctx, 'TREE', sx + obj.w / 2, sy - 6);
    } else if (obj.type === 'rock') {
      ctx.fillStyle = '#6c757d';
      ctx.fillRect(sx + 4, sy + 4, obj.w - 8, obj.h - 4);
      ctx.fillRect(sx, sy + 14, obj.w, obj.h - 14);
      ctx.fillStyle = '#9aa5b1';
      ctx.fillRect(sx + 8, sy + 8, obj.w - 22, 10);
      ctx.strokeStyle = '#343a40';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx + obj.w * 0.45, sy + 10);
      ctx.lineTo(sx + obj.w * 0.55, sy + obj.h * 0.5);
      ctx.lineTo(sx + obj.w * 0.35, sy + obj.h * 0.78);
      ctx.stroke();
      drawObjectLabel(ctx, 'ROCK', sx + obj.w / 2, sy - 6);
    } else if (obj.type === 'ice') {
      ctx.fillStyle = '#72d4ff';
      ctx.fillRect(sx, sy, obj.w, obj.h);
      ctx.fillStyle = '#c9f2ff';
      ctx.fillRect(sx + 5, sy + 5, obj.w - 14, 14);
      ctx.fillRect(sx + 8, sy + 26, 12, obj.h - 34);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.strokeRect(sx + 1.5, sy + 1.5, obj.w - 3, obj.h - 3);
      drawObjectLabel(ctx, 'ICE', sx + obj.w / 2, sy - 6);
    } else if (obj.type === 'laser') {
      if (obj.active === false) {
        ctx.fillStyle = '#495057';
        ctx.fillRect(sx, sy, obj.w, 12);
        drawObjectLabel(ctx, 'OFF', sx + obj.w / 2, sy - 6);
      } else {
        const pulse = 0.7 + Math.sin(time * 22) * 0.3;
        ctx.save();
        ctx.fillStyle = '#343a40';
        ctx.fillRect(sx - 4, sy, obj.w + 8, 12);
        ctx.globalAlpha = pulse;
        ctx.fillStyle = '#ff2a55';
        ctx.fillRect(sx + 2, sy + 12, obj.w - 4, obj.h - 12);
        ctx.fillStyle = '#ffd6e0';
        ctx.fillRect(sx + obj.w / 2 - 2, sy + 12, 4, obj.h - 12);
        ctx.restore();
        drawObjectLabel(ctx, 'LASER', sx + obj.w / 2, sy - 6);
      }
    } else if (obj.type === 'gate') {
      if (obj.open) {
        ctx.fillStyle = '#45d17a';
        ctx.fillRect(sx, sy, obj.w, 16);
        drawObjectLabel(ctx, 'OPEN', sx + obj.w / 2, sy - 6);
      } else {
        ctx.fillStyle = '#3c4b6e';
        ctx.fillRect(sx, sy, obj.w, obj.h);
        ctx.fillStyle = '#ff8c2b';
        for (let gy = sy + 12; gy < sy + obj.h - 8; gy += 22) {
          ctx.fillRect(sx + 4, gy, obj.w - 8, 6);
        }
        drawObjectLabel(ctx, 'GATE', sx + obj.w / 2, sy - 6);
      }
    } else if (obj.type === 'goal') {
      ctx.fillStyle = '#e9ecef';
      ctx.fillRect(sx + 10, sy, 6, obj.h);
      const wave = Math.sin(time * 6) * 3;
      ctx.fillStyle = '#ff8c2b';
      ctx.fillRect(sx + 16, sy + 6, 42, 26 + wave * 0.3);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('GOAL', sx + 20, sy + 23);
    }
  }
}

function drawStarShape(ctx, cx, cy, outerR, innerR, fill, stroke) {
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = stroke;
  ctx.stroke();
  ctx.restore();
}

function drawObjectLabel(ctx, text, cx, y) {
  ctx.save();
  ctx.font = '800 11px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(15, 22, 38, 0.78)';
  const w = ctx.measureText(text).width + 10;
  ctx.fillRect(cx - w / 2, y - 11, w, 14);
  ctx.fillStyle = '#ffffff';
  ctx.fillText(text, cx, y);
  ctx.restore();
}
