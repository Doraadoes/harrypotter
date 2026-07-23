/* ==========================================================================
   CYRUS HACKATHON - CUSTOM MAGIC WAND CURSOR & SPARK PARTICLES
   ========================================================================== */

class MagicWandCursor {
  constructor() {
    this.cursorEl = document.getElementById('wand-cursor');
    if (!this.cursorEl) return;

    this.sparks = [];
    this.mouse = { x: -100, y: -100 };
    this.lastMouse = { x: -100, y: -100 };

    this.initCanvas();
    this.bindEvents();
    this.animate();
  }

  initCanvas() {
    this.trailCanvas = document.createElement('canvas');
    this.trailCanvas.style.position = 'fixed';
    this.trailCanvas.style.top = '0';
    this.trailCanvas.style.left = '0';
    this.trailCanvas.style.width = '100vw';
    this.trailCanvas.style.height = '100vh';
    this.trailCanvas.style.pointerEvents = 'none';
    this.trailCanvas.style.zIndex = '9998';
    document.body.appendChild(this.trailCanvas);

    this.ctx = this.trailCanvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.trailCanvas.width = window.innerWidth;
    this.trailCanvas.height = window.innerHeight;
  }

  bindEvents() {
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.cursorEl.style.transform = `translate3d(${this.mouse.x}px, ${this.mouse.y}px, 0)`;

      // Spawn trail spark if mouse moved significantly
      const dist = Math.hypot(this.mouse.x - this.lastMouse.x, this.mouse.y - this.lastMouse.y);
      if (dist > 5) {
        this.addSpark(this.mouse.x, this.mouse.y, false);
        this.lastMouse.x = this.mouse.x;
        this.lastMouse.y = this.mouse.y;
      }
    });

    window.addEventListener('click', (e) => {
      // Create spell burst explosion on click!
      for (let i = 0; i < 24; i++) {
        this.addSpark(e.clientX, e.clientY, true);
      }
      if (window.arcaneAudio) {
        window.arcaneAudio.playSpellCastSound();
      }
    });
  }

  addSpark(x, y, isBurst) {
    const angle = Math.random() * Math.PI * 2;
    const speed = isBurst ? (Math.random() * 6 + 2) : (Math.random() * 1.5 + 0.5);
    const colors = ['#f3c669', '#ffd700', '#00f2fe', '#ffffff', '#a855f7'];

    this.sparks.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed + (isBurst ? 0 : 0.5),
      size: Math.random() * (isBurst ? 4 : 2.5) + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1,
      decay: Math.random() * 0.04 + 0.02
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.trailCanvas.width, this.trailCanvas.height);

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= s.decay;

      if (s.life <= 0) {
        this.sparks.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.globalAlpha = s.life;
      this.ctx.fillStyle = s.color;
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = s.color;
      this.ctx.beginPath();
      this.ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
    }

    requestAnimationFrame(() => this.animate());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.innerWidth > 768) {
    window.magicCursor = new MagicWandCursor();
  }
});
