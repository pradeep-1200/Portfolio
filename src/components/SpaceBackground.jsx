import { useRef, useEffect, useState } from 'react';

// ── Star canvas background ──────────────────────────────────
export default function SpaceBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    // Stars
    const STAR_COUNT = 220;
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.4 + 0.2,
      alpha: Math.random() * 0.7 + 0.1,
      speed: Math.random() * 0.3 + 0.05,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinkleDir: Math.random() > 0.5 ? 1 : -1,
    }));

    // Shooting stars
    const SHOOT_INTERVAL = 4000;
    let shootingStars = [];
    let lastShoot = Date.now() - 2000;

    function spawnShooting() {
      shootingStars.push({
        x: Math.random() * W * 0.6,
        y: Math.random() * H * 0.4,
        len: Math.random() * 100 + 80,
        speed: Math.random() * 6 + 5,
        alpha: 1,
        angle: Math.PI / 6 + Math.random() * 0.2,
        life: 1,
      });
    }

    // Particles
    const PARTICLE_COUNT = 35;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.2 + 0.2,
      alpha: 0,
      speed: Math.random() * 0.3 + 0.1,
      vy: -(Math.random() * 0.3 + 0.1),
      vx: (Math.random() - 0.5) * 0.2,
      life: 0,
      maxLife: Math.random() * 200 + 100,
    }));

    let frame = 0;

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Nebula gradients
      const grad1 = ctx.createRadialGradient(W * 0.3, H * 0.3, 0, W * 0.3, H * 0.3, W * 0.45);
      grad1.addColorStop(0, 'rgba(93,169,255,0.028)');
      grad1.addColorStop(1, 'transparent');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, W, H);

      const grad2 = ctx.createRadialGradient(W * 0.75, H * 0.65, 0, W * 0.75, H * 0.65, W * 0.4);
      grad2.addColorStop(0, 'rgba(124,92,255,0.022)');
      grad2.addColorStop(1, 'transparent');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, W, H);

      // Stars
      stars.forEach(s => {
        s.alpha += s.twinkleSpeed * s.twinkleDir;
        if (s.alpha > 0.9 || s.alpha < 0.05) s.twinkleDir *= -1;
        s.y -= s.speed * 0.03;
        if (s.y < 0) s.y = H;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
        ctx.fill();
      });

      // Shooting stars
      const now = Date.now();
      if (now - lastShoot > SHOOT_INTERVAL) {
        spawnShooting();
        lastShoot = now;
      }
      shootingStars = shootingStars.filter(s => s.life > 0.01);
      shootingStars.forEach(s => {
        s.life -= 0.018;
        const dx = Math.cos(s.angle) * s.len;
        const dy = Math.sin(s.angle) * s.len;
        const grad = ctx.createLinearGradient(s.x, s.y, s.x + dx, s.y + dy);
        grad.addColorStop(0, `rgba(255,255,255,${s.life * 0.9})`);
        grad.addColorStop(0.5, `rgba(93,169,255,${s.life * 0.5})`);
        grad.addColorStop(1, 'transparent');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x + dx, s.y + dy);
        ctx.stroke();
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
      });

      // Floating particles
      particles.forEach(p => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        const progress = p.life / p.maxLife;
        p.alpha = progress < 0.1 ? progress * 6 : progress > 0.9 ? (1 - progress) * 10 : 0.5;
        if (p.life >= p.maxLife) {
          p.x = Math.random() * W;
          p.y = Math.random() * H;
          p.life = 0;
          p.maxLife = Math.random() * 200 + 100;
          p.vy = -(Math.random() * 0.3 + 0.1);
          p.vx = (Math.random() - 0.5) * 0.2;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(93,169,255,${p.alpha * 0.5})`;
        ctx.fill();
      });

      frame++;
      animId = requestAnimationFrame(draw);
    }

    draw();

    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
