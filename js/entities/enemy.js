import { getEnemySprite } from '../render/sprites.js';

export class Enemy {
  constructor(def, scaling = {}) {
    this.id = def.id;
    // 'red_slime' | 'blue_slime' | 'bat' | 'turret' | 'robot'
    // | 'hopper' | 'ghost' | 'crab' | 'drone' | 'knight' | 'ninja_bot'
    this.type = def.type;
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

    let defaultSpeed = 65;
    let baseW = 36;
    let baseH = 24;
    let baseHp = def.hp ?? 2;
    const isFlying = this.type === 'bat' || this.type === 'ghost' || this.type === 'drone';

    if (this.type === 'bat') {
      baseW = 36;
      baseH = 20;
      baseHp = def.hp ?? 1;
      defaultSpeed = 85;
    } else if (this.type === 'turret') {
      baseW = 36;
      baseH = 26;
      baseHp = def.hp ?? 2;
    } else if (this.type === 'hopper') {
      baseW = 36;
      baseH = 26;
      baseHp = def.hp ?? 2;
      defaultSpeed = 95;
    } else if (this.type === 'ghost') {
      baseW = 36;
      baseH = 30;
      baseHp = def.hp ?? 2;
      defaultSpeed = 72;
    } else if (this.type === 'crab') {
      baseW = 38;
      baseH = 24;
      baseHp = def.hp ?? 2;
      defaultSpeed = 80;
    } else if (this.type === 'drone') {
      baseW = 38;
      baseH = 26;
      baseHp = def.hp ?? 2;
      defaultSpeed = 85;
    } else if (this.type === 'knight') {
      baseW = 40;
      baseH = 34;
      baseHp = def.hp ?? 3;
      defaultSpeed = 58;
    } else if (this.type === 'ninja_bot') {
      baseW = 36;
      baseH = 32;
      baseHp = def.hp ?? 2;
      defaultSpeed = 90;
    }

    this.speed = Math.round((def.speed || defaultSpeed) * spdMult);
    this.dir = def.dir || -1;

    this.hp = Math.max(1, Math.round(baseHp * hpMult));
    this.w = Math.round(baseW * this.scale);
    this.h = Math.round(baseH * this.scale);

    // Keep ground enemies planted on ground when scaled
    if (!isFlying && this.scale !== 1) {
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

    // Extra AI state for hopping / dashing / chasing enemies
    this.vy = 0;
    this.onGround = true;
    this.hopTimer = 0.8;
    this.dashTimer = 0;
    this.dashCooldown = 0;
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
    } else if (this.type === 'hopper') {
      if (this.onGround) {
        this.hopTimer -= effDt;
        if (this.hopTimer <= 0) {
          this.vy = -340;
          this.onGround = false;
          this.hopTimer = 1.1;
        }
      } else {
        this.x += this.dir * this.speed * 1.35 * effDt;
        this.vy += 980 * effDt;
        this.y += this.vy * effDt;
        if (this.y >= this.startY) {
          this.y = this.startY;
          this.vy = 0;
          this.onGround = true;
        }
        if (this.x < this.startX - this.patrolRange) {
          this.x = this.startX - this.patrolRange;
          this.dir = 1;
        } else if (this.x > this.startX + this.patrolRange) {
          this.x = this.startX + this.patrolRange;
          this.dir = -1;
        }
      }
    } else if (this.type === 'ghost') {
      const dx = player.x - this.x;
      const dy = (player.y - 16) - this.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 420 && dist > 10) {
        this.dir = dx >= 0 ? 1 : -1;
        this.x += (dx / dist) * this.speed * 0.95 * effDt;
        this.y += (dy / dist) * this.speed * 0.72 * effDt;
        const maxLeash = this.patrolRange + 110;
        this.x = Math.max(this.startX - maxLeash, Math.min(this.startX + maxLeash, this.x));
        this.y = Math.max(this.startY - 130, Math.min(this.startY + 90, this.y));
      } else {
        this.x += this.dir * this.speed * 0.8 * effDt;
        if (this.x < this.startX - this.patrolRange) {
          this.x = this.startX - this.patrolRange;
          this.dir = 1;
        } else if (this.x > this.startX + this.patrolRange) {
          this.x = this.startX + this.patrolRange;
          this.dir = -1;
        }
        const targetY = this.startY + Math.sin(this.animTimer * 3.0) * 16;
        this.y += (targetY - this.y) * Math.min(1, effDt * 3);
      }
    } else if (this.type === 'crab') {
      if (this.dashCooldown > 0) this.dashCooldown = Math.max(0, this.dashCooldown - effDt);
      if (this.dashTimer > 0) {
        this.dashTimer = Math.max(0, this.dashTimer - effDt);
        this.x += this.dir * this.speed * 2.35 * effDt;
      } else {
        const dx = player.x - this.x;
        if (Math.abs(dx) < 280 && Math.abs(player.y - this.y) < 120 && this.dashCooldown <= 0) {
          this.dir = dx >= 0 ? 1 : -1;
          this.dashTimer = 0.55;
          this.dashCooldown = 2.3;
        } else {
          this.x += this.dir * this.speed * effDt;
        }
      }
      if (this.x < this.startX - this.patrolRange) {
        this.x = this.startX - this.patrolRange;
        this.dir = 1;
        this.dashTimer = 0;
      } else if (this.x > this.startX + this.patrolRange) {
        this.x = this.startX + this.patrolRange;
        this.dir = -1;
        this.dashTimer = 0;
      }
    } else if (this.type === 'drone') {
      this.x += this.dir * this.speed * effDt;
      if (this.x < this.startX - this.patrolRange) {
        this.x = this.startX - this.patrolRange;
        this.dir = 1;
      } else if (this.x > this.startX + this.patrolRange) {
        this.x = this.startX + this.patrolRange;
        this.dir = -1;
      }
      this.y = this.startY + Math.sin(this.animTimer * 4.2) * 10;

      const dx = (player.x + player.w / 2) - (this.x + this.w / 2);
      const dy = (player.y + player.h / 2) - (this.y + this.h / 2);
      if (Math.abs(dx) < 520) {
        this.shootTimer -= effDt;
        if (this.shootTimer <= 0) {
          this.shootTimer = this.shootInterval;
          const dist = Math.max(1, Math.hypot(dx, dy));
          const spd = 250 * this.bulletSpeedMult;
          spawnEnemyBullet(
            this.x + this.w / 2 - 4,
            this.y + this.h,
            Math.round((dx / dist) * spd),
            Math.round((dy / dist) * spd)
          );
        }
      }
    } else if (this.type === 'knight') {
      const dx = player.x - this.x;
      const facingPlayer = (dx > 0 && this.dir > 0) || (dx < 0 && this.dir < 0);
      const charging = facingPlayer && Math.abs(dx) < 340 && Math.abs(player.y - this.y) < 90;
      const moveSpeed = charging ? this.speed * 2.15 : this.speed;
      this.x += this.dir * moveSpeed * effDt;
      if (this.x < this.startX - this.patrolRange) {
        this.x = this.startX - this.patrolRange;
        this.dir = 1;
      } else if (this.x > this.startX + this.patrolRange) {
        this.x = this.startX + this.patrolRange;
        this.dir = -1;
      }
    } else if (this.type === 'ninja_bot') {
      const dx = player.x - this.x;
      if (Math.abs(dx) < 500) {
        this.dir = dx >= 0 ? 1 : -1;
        this.shootTimer -= effDt;
        if (this.shootTimer <= 0) {
          this.shootTimer = Math.max(1.2, this.shootInterval);
          spawnEnemyBullet(
            this.x + (this.dir > 0 ? this.w : -8),
            this.y + 12,
            this.dir * Math.round(310 * this.bulletSpeedMult),
            0
          );
        }
      }

      if (this.onGround) {
        this.x += this.dir * this.speed * 0.7 * effDt;
        this.hopTimer -= effDt;
        if (this.hopTimer <= 0) {
          this.vy = -310;
          this.onGround = false;
          this.hopTimer = 1.8;
        }
      } else {
        this.x += this.dir * this.speed * effDt;
        this.vy += 980 * effDt;
        this.y += this.vy * effDt;
        if (this.y >= this.startY) {
          this.y = this.startY;
          this.vy = 0;
          this.onGround = true;
        }
      }
      if (this.x < this.startX - this.patrolRange) {
        this.x = this.startX - this.patrolRange;
        this.dir = 1;
      } else if (this.x > this.startX + this.patrolRange) {
        this.x = this.startX + this.patrolRange;
        this.dir = -1;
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
    this.vy = 0;
    this.onGround = true;
    this.hopTimer = 0.8;
    this.dashTimer = 0;
    this.dashCooldown = 0;
  }

  draw(ctx, cameraX) {
    if (!this.alive) return;
    const sx = Math.floor(this.x - cameraX);
    const sy = Math.floor(this.y);

    const frame = (this.type === 'hopper' || this.type === 'ninja_bot')
      ? (this.onGround ? 0 : 1)
      : Math.floor(this.animTimer * 8) % 2;
    const sprite = getEnemySprite(this.type, frame, this.dir > 0, 3);

    ctx.save();
    if (this.type === 'ghost') {
      ctx.globalAlpha = 0.78 + Math.sin(this.animTimer * 5) * 0.14;
    }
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
