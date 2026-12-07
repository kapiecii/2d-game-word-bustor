import { getEnemySprite } from '../render/sprites.js';

export class Enemy {
  constructor(def, scaling = {}) {
    this.id = def.id;
    this.type = def.type; // 'red_slime' | 'blue_slime' | 'bat' | 'turret' | 'robot'
    this.word = def.word || 'Enemy';
    this.scale = def.scale || 1;
    this.sizeTag = def.sizeTag || null; // 'big' | 'small'
    this.heightTag = def.heightTag || null; // 'high' | 'low'

    const hpMult = scaling.enemyHpMult || 1;
    const spdMult = scaling.enemySpeedMult || 1;
    this.bulletSpeedMult = scaling.bulletSpeedMult || 1;

    this.x = def.x;
    this.y = def.y;
    this.startX = def.x;
    this.startY = def.y;
    this.patrolRange = def.patrolRange || 90;
    this.speed = Math.round((def.speed || (def.type === 'bat' ? 85 : 65)) * spdMult);
    this.dir = def.dir || -1;

    let baseW = 36;
    let baseH = 24;
    let baseHp = def.hp ?? 2;
    if (this.type === 'bat') {
      baseW = 36;
      baseH = 20;
      baseHp = def.hp ?? 1;
    } else if (this.type === 'turret') {
      baseW = 36;
      baseH = 26;
      baseHp = def.hp ?? 2;
    }

    this.hp = Math.max(1, Math.round(baseHp * hpMult));
    this.w = Math.round(baseW * this.scale);
    this.h = Math.round(baseH * this.scale);

    // Keep ground enemies planted on ground when scaled
    if (this.type !== 'bat' && this.scale !== 1) {
      const groundBottom = def.y + baseH;
      this.y = groundBottom - this.h;
      this.startY = this.y;
    }

    this.maxHp = this.hp;
    this.alive = true;
    this.hitFlash = 0;
    this.slowTimer = 0;
    this.animTimer = 0;
    this.shootInterval = Math.max(1.0, (def.shootInterval || 2.4) / spdMult);
    this.shootTimer = this.shootInterval;
  }

  update(dt, player, spawnEnemyBullet) {
    if (!this.alive) return;
    if (this.hitFlash > 0) this.hitFlash = Math.max(0, this.hitFlash - dt);
    if (this.slowTimer > 0) this.slowTimer = Math.max(0, this.slowTimer - dt);
    const effDt = this.slowTimer > 0 ? dt * 0.45 : dt;
    this.animTimer += effDt;

    if (this.type === 'red_slime' || this.type === 'blue_slime' || this.type === 'robot') {
      this.x += this.dir * this.speed * effDt;
      if (this.x < this.startX - this.patrolRange) {
        this.x = this.startX - this.patrolRange;
        this.dir = 1;
      } else if (this.x > this.startX + this.patrolRange) {
        this.x = this.startX + this.patrolRange;
        this.dir = -1;
      }
    } else if (this.type === 'bat') {
      this.x += this.dir * this.speed * effDt;
      if (this.x < this.startX - this.patrolRange) {
        this.x = this.startX - this.patrolRange;
        this.dir = 1;
      } else if (this.x > this.startX + this.patrolRange) {
        this.x = this.startX + this.patrolRange;
        this.dir = -1;
      }
      this.y = this.startY + Math.sin(this.animTimer * 3.8) * 22;
    } else if (this.type === 'turret') {
      this.dir = player.x < this.x ? -1 : 1;
      const dist = Math.abs(player.x - this.x);
      if (dist < 620) {
        this.shootTimer -= effDt;
        if (this.shootTimer <= 0) {
          this.shootTimer = this.shootInterval;
          spawnEnemyBullet(
            this.x + (this.dir > 0 ? this.w : -8),
            this.y + 10,
            this.dir * Math.round(270 * this.bulletSpeedMult),
            0
          );
        }
      }
    }
  }

  takeDamage(amount) {
    if (!this.alive) return false;
    this.hp -= amount;
    this.hitFlash = 0.14;
    if (this.hp <= 0) {
      this.alive = false;
      return true;
    }
    return false;
  }

  respawn() {
    this.x = this.startX;
    this.y = this.startY;
    this.hp = this.maxHp;
    this.alive = true;
    this.hitFlash = 0;
    this.shootTimer = this.shootInterval;
  }

  draw(ctx, cameraX) {
    if (!this.alive) return;
    const sx = Math.floor(this.x - cameraX);
    const sy = Math.floor(this.y);

    const frame = Math.floor(this.animTimer * 8) % 2;
    const sprite = getEnemySprite(this.type, frame, this.dir > 0, 3);

    ctx.save();
    if (this.hitFlash > 0) {
      ctx.filter = 'brightness(2.2)';
    } else if (this.slowTimer > 0) {
      ctx.filter = 'hue-rotate(150deg) brightness(1.25)';
    }
    ctx.drawImage(sprite, sx, sy, this.w, this.h);
    ctx.restore();

    // Compact HP bar above damaged multi-HP enemies
    if (this.maxHp > 1 && this.hp < this.maxHp) {
      const barW = Math.max(28, this.w);
      const barH = 5;
      const bx = sx + Math.floor((this.w - barW) / 2);
      const by = sy - 9;
      ctx.fillStyle = 'rgba(15, 22, 38, 0.85)';
      ctx.fillRect(bx - 1, by - 1, barW + 2, barH + 2);
      ctx.fillStyle = '#3a4663';
      ctx.fillRect(bx, by, barW, barH);
      ctx.fillStyle = '#ff6b6b';
      ctx.fillRect(bx, by, Math.max(2, Math.floor(barW * (this.hp / this.maxHp))), barH);
    }
  }
}
