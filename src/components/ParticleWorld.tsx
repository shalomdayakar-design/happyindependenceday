import React, { useEffect, useRef } from 'react';

interface ParticleTrail {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
}

interface ParticleWorldProps {
  mouseX: number;
  mouseY: number;
}

export const ParticleWorld: React.FC<ParticleWorldProps> = ({ mouseX, mouseY }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<ParticleTrail[]>([]);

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

    const tricolor = ['#FF9933', '#FFFFFF', '#138808', '#FFD700'];

    // Spawn mouse trail particles
    const currentX = mouseX * width;
    const currentY = mouseY * height;

    if (currentX > 0 && currentY > 0) {
      for (let i = 0; i < 2; i++) {
        particlesRef.current.push({
          x: currentX + (Math.random() - 0.5) * 10,
          y: currentY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 1.2,
          vy: (Math.random() - 0.5) * 1.2 - 0.5,
          size: Math.random() * 3 + 1,
          color: tricolor[Math.floor(Math.random() * tricolor.length)],
          alpha: 0.8,
        });
      }
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const particles = particlesRef.current;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.02;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mouseX, mouseY]);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-25" />;
};
