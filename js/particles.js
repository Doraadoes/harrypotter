/* ==========================================================================
   CYRUS HACKATHON - CANVAS PARTICLE & FOG ENGINE (CANDLES REMOVED)
   ========================================================================== */

class MagicalParticleEngine {
  constructor() {
    this.canvas = document.getElementById('particles-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    
    this.particles = [];
    this.fogClouds = [];
    
    this.resize();
    this.initEntities();
    this.bindEvents();
    this.animate();
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());
  }

  initEntities() {
    // Golden Dust & Fireflies (60 items)
    this.particles = [];
    for (let i = 0; i < 60; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 2 + 0.5,
        color: Math.random() > 0.3 ? '#f3c669' : '#00f2fe',
        alpha: Math.random() * 0.7 + 0.2,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: -Math.random() * 0.3 - 0.1,
        pulseSpeed: Math.random() * 0.02 + 0.01
      });
    }

    // Volumetric Fog Clouds (4 soft clouds)
    this.fogClouds = [];
    for (let i = 0; i < 4; i++) {
      this.fogClouds.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: 200 + Math.random() * 250,
        speedX: 0.15 + Math.random() * 0.2,
        alpha: 0.05 + Math.random() * 0.04
      });
    }
  }

  drawFog() {
    this.fogClouds.forEach(cloud => {
      cloud.x += cloud.speedX;
      if (cloud.x - cloud.radius > this.width) {
        cloud.x = -cloud.radius;
        cloud.y = Math.random() * this.height;
      }

      const grad = this.ctx.createRadialGradient(
        cloud.x, cloud.y, 0,
        cloud.x, cloud.y, cloud.radius
      );
      grad.addColorStop(0, `rgba(168, 85, 247, ${cloud.alpha})`);
      grad.addColorStop(0.5, `rgba(56, 189, 248, ${cloud.alpha * 0.4})`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      this.ctx.fillStyle = grad;
      this.ctx.beginPath();
      this.ctx.arc(cloud.x, cloud.y, cloud.radius, 0, Math.PI * 2);
      this.ctx.fill();
    });
  }

  drawParticles() {
    this.particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.alpha += Math.sin(p.pulseSpeed) * 0.008;

      if (p.y < -10) {
        p.y = this.height + 10;
        p.x = Math.random() * this.width;
      }
      if (p.x < -10 || p.x > this.width + 10) {
        p.x = Math.random() * this.width;
      }

      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0.1, Math.min(0.9, p.alpha));
      this.ctx.fillStyle = p.color;
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = p.color;

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.drawFog();
    this.drawParticles();
    requestAnimationFrame(() => this.animate());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.magicalEngine = new MagicalParticleEngine();
});
