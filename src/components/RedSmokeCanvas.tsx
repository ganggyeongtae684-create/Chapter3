import { useEffect, useRef } from 'react';

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: 'red' | 'crimson' | 'purple';
  life: number;
  maxLife: number;
}

export function RedSmokeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const createParticle = (initial = false): SmokeParticle => {
      const hues: SmokeParticle['hue'][] = ['red', 'red', 'crimson', 'purple'];
      const maxLife = 360 + Math.random() * 320;
      return {
        x: Math.random() * width,
        y: initial ? height * (0.45 + Math.random() * 0.6) : height + 40 + Math.random() * 80,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(0.32 + Math.random() * 0.55),
        radius: 65 + Math.random() * 135,
        alpha: 0.04 + Math.random() * 0.08,
        hue: hues[Math.floor(Math.random() * hues.length)],
        life: initial ? Math.random() * maxLife : 0,
        maxLife,
      };
    };

    const particleCount = width < 768 ? 20 : 34;
    const particles: SmokeParticle[] = Array.from({ length: particleCount }, () => createParticle(true));

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle bottom Red Smoke atmospheric gradient bed
      const floorGrad = ctx.createLinearGradient(0, height * 0.65, 0, height);
      floorGrad.addColorStop(0, 'rgba(127, 29, 29, 0)');
      floorGrad.addColorStop(0.65, 'rgba(127, 29, 29, 0.09)');
      floorGrad.addColorStop(1, 'rgba(153, 27, 27, 0.22)');
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, height * 0.65, width, height * 0.35);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life += 1;
        p.x += p.vx + Math.sin(p.life * 0.012 + i) * 0.22;
        p.y += p.vy;

        const progress = p.life / p.maxLife;
        const fade = progress < 0.2 ? progress / 0.2 : Math.max(0, 1 - (progress - 0.2) / 0.8);
        const currentAlpha = p.alpha * fade;

        if (p.life >= p.maxLife || p.y < -p.radius) {
          particles[i] = createParticle(false);
          continue;
        }

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        if (p.hue === 'red') {
          grad.addColorStop(0, `rgba(220, 38, 38, ${currentAlpha})`);
          grad.addColorStop(0.55, `rgba(127, 29, 29, ${currentAlpha * 0.55})`);
          grad.addColorStop(1, 'rgba(10, 8, 18, 0)');
        } else if (p.hue === 'crimson') {
          grad.addColorStop(0, `rgba(185, 28, 28, ${currentAlpha * 0.9})`);
          grad.addColorStop(0.55, `rgba(88, 28, 135, ${currentAlpha * 0.4})`);
          grad.addColorStop(1, 'rgba(10, 8, 18, 0)');
        } else {
          grad.addColorStop(0, `rgba(147, 51, 234, ${currentAlpha * 0.65})`);
          grad.addColorStop(1, 'rgba(10, 8, 18, 0)');
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 mix-blend-screen opacity-80"
    />
  );
}
