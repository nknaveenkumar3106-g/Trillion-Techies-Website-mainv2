/* Trillion Techies - Gold Particle System */
/* Single fixed canvas with slow, smooth particles - NO blinking/pulsing */

class GoldParticleSystem {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.animationId = null;
    this.width = 0;
    this.height = 0;
    
    // Configuration - Dark, subtle, slow
    this.config = {
      particleCount: 90,
      particleColors: ['#FDC634', '#EAB308', '#D4A017'],
      lineColor: 'rgba(253, 198, 52, 1)',
      lineDistance: 200,
      particleSize: { min: 2, max: 3 },
      speed: { min: 0.1, max: 0.3 },
      opacity: { min: 0.25, max: 0.35 },
      lineAlpha: 0.5
    };
    
    this.init();
    this.watchTheme();
  }

  isLightTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  isMobile() {
    return window.innerWidth <= 768;
  }

  applyTheme() {
    if (this.isLightTheme()) {
      this.config.lineColor = 'rgba(217, 164, 4, 1)';
      this.config.lineAlpha = 0.85;
      this.config.particleColors = ['#D9A404', '#E8B811', '#C9960C'];
      this.config.opacity = { min: 0.55, max: 0.7 };
    } else {
      this.config.lineColor = 'rgba(253, 198, 52, 1)';
      this.config.lineAlpha = 0.5;
      this.config.particleColors = ['#FDC634', '#EAB308', '#D4A017'];
      this.config.opacity = { min: 0.25, max: 0.35 };
    }
  }

  watchTheme() {
    this.applyTheme();
    const observer = new MutationObserver(() => {
      this.applyTheme();
      this.createParticles();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });
  }
  
  init() {
    this.createCanvas();
    this.resize();
    this.createParticles();
    this.setupEventListeners();
    this.animate();
  }
  
  createCanvas() {
    this.canvas = document.createElement('canvas');
    this.canvas.id = 'globalParticleCanvas';
    this.canvas.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 0;
    `;
    document.body.prepend(this.canvas);
    this.ctx = this.canvas.getContext('2d');
  }
  
  resize() {
    const dpr = window.devicePixelRatio || 1;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.canvas.style.height = '100vh';
    
    this.ctx.scale(dpr, dpr);
  }
  
  createParticles() {
    // On mobile, use far fewer particles so only a small amount of
    // connecting lines are visible (lines scale with particle count).
    const count = this.isMobile() ? 30 : this.config.particleCount;
    this.particles = [];
    for (let i = 0; i < count; i++) {
      this.particles.push(this.createParticle());
    }
  }
  
  createParticle() {
    return {
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      size: this.random(this.config.particleSize.min, this.config.particleSize.max),
      color: this.config.particleColors[Math.floor(Math.random() * this.config.particleColors.length)],
      speedX: (Math.random() - 0.5) * this.config.speed.max,
      speedY: (Math.random() - 0.5) * this.config.speed.max,
      opacity: this.random(this.config.opacity.min, this.config.opacity.max)
    };
  }
  
  random(min, max) {
    return Math.random() * (max - min) + min;
  }
  
  setupEventListeners() {
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        this.resize();
        this.createParticles();
      }, 250);
    });
  }
  
  updateParticle(particle) {
    // Slow, steady movement - NO pulse/blink
    particle.x += particle.speedX;
    particle.y += particle.speedY;
    
    // Wrap around edges
    if (particle.x < 0) particle.x = this.width;
    if (particle.x > this.width) particle.x = 0;
    if (particle.y < 0) particle.y = this.height;
    if (particle.y > this.height) particle.y = 0;
  }
  
  drawParticle(particle) {
    this.ctx.save();
    this.ctx.globalAlpha = particle.opacity;
    this.ctx.fillStyle = particle.color;
    this.ctx.beginPath();
    this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.restore();
  }
  
  drawLines() {
    this.ctx.save();
    this.ctx.strokeStyle = this.config.lineColor;
      this.ctx.lineWidth = 0.5;
    
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < this.config.lineDistance) {
          const opacity = (1 - distance / this.config.lineDistance) * this.config.lineAlpha;
          this.ctx.globalAlpha = opacity;
          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.stroke();
        }
      }
    }
    
    this.ctx.restore();
  }
  
  animate() {
    // Clear canvas
    this.ctx.clearRect(0, 0, this.width, this.height);
    
    // Update and draw particles
    this.particles.forEach(particle => {
      this.updateParticle(particle);
      this.drawParticle(particle);
    });
    
    // Draw connecting lines
    this.drawLines();
    
    this.animationId = requestAnimationFrame(() => this.animate());
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new GoldParticleSystem();
});
