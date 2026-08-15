import React, { useEffect, useRef } from 'react';
import { audioSynth } from '../utils/audioSynth';

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  size: number;
  gravity: number;
  trail: { x: number; y: number }[];
}

interface FireworkRocket {
  x: number;
  y: number;
  targetY: number;
  vy: number;
  color: string;
  shape: 'circle' | 'ring' | 'star' | 'heart' | 'golden_shower';
}

interface FireworksEngineProps {
  autoLaunch?: boolean;
}

export const FireworksEngine: React.FC<FireworksEngineProps> = ({ autoLaunch = true }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles: FireworkParticle[] = [];
    const rockets: FireworkRocket[] = [];
    const colors = ['#FF9933', '#FFFFFF', '#138808', '#000080', '#FFD700', '#F59E0B'];
    const shapes: ('circle' | 'ring' | 'star' | 'heart' | 'golden_shower')[] = [
      'circle',
      'ring',
      'star',
      'heart',
      'golden_shower',
    ];

    const createExplosion = (x: number, y: number, color: string, shape: string) => {
      audioSynth.playFireworkExplosion();

      const numParticles = shape === 'golden_shower' ? 120 : 80;

      for (let i = 0; i < numParticles; i++) {
        let vx = 0;
        let vy = 0;
        const angle = (i * Math.PI * 2) / numParticles;
        const speed = Math.random() * 5 + 2;

        if (shape === 'ring') {
          vx = Math.cos(angle) * 5;
          vy = Math.sin(angle) * 5;
        } else if (shape === 'heart') {
          // Parametric heart formula
          const t = angle;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          vx = hx * 0.25;
          vy = hy * 0.25;
        } else if (shape === 'star') {
          const r = (i % 2 === 0 ? 6 : 2.5) * (Math.random() * 0.4 + 0.8);
          vx = Math.cos(angle) * r;
          vy = Math.sin(angle) * r;
        } else {
          vx = Math.cos(angle) * speed;
          vy = Math.sin(angle) * speed;
        }

        particles.push({
          x,
          y,
          vx,
          vy,
          color: shape === 'golden_shower' ? '#FFD700' : color,
          alpha: 1,
          decay: Math.random() * 0.018 + 0.01,
          size: Math.random() * 3 + 1.5,
          gravity: shape === 'golden_shower' ? 0.08 : 0.04,
          trail: [],
        });
      }
    };

    const launchRocketAt = (targetX: number, targetY: number) => {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      rockets.push({
        x: targetX,
        y: height,
        targetY: targetY,
        vy: -Math.random() * 4 - 8,
        color,
        shape,
      });
    };

    // Global Click Handler to launch fireworks
    const handleClick = (e: MouseEvent) => {
      launchRocketAt(e.clientX, e.clientY);
    };
    window.addEventListener('click', handleClick);

    let lastAutoLaunch = 0;

    const render = (time: number) => {
      ctx.fillStyle = 'rgba(2, 4, 10, 0.2)'; // Smooth motion blur trail
      ctx.fillRect(0, 0, width, height);

      // Auto launch distant fireworks periodically
      if (autoLaunch && time - lastAutoLaunch > 1800) {
        lastAutoLaunch = time;
        launchRocketAt(
          Math.random() * (width * 0.8) + width * 0.1,
          Math.random() * (height * 0.5) + height * 0.1
        );
      }

      // Update Rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;

        // Draw rocket trail
        ctx.fillStyle = r.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY) {
          createExplosion(r.x, r.y, r.color, r.shape);
          rockets.splice(i, 1);
        }
      }

      // Update Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= p.decay;

        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 5) p.trail.shift();

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;

        // Particle Spark Trail
        if (p.trail.length > 1) {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size * 0.6;
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let t = 1; t < p.trail.length; t++) {
            ctx.lineTo(p.trail[t].x, p.trail[t].y);
          }
          ctx.stroke();
        }

        // Particle Head
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('click', handleClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, [autoLaunch]);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-30" />;
};
