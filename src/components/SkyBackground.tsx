import React, { useEffect, useRef } from 'react';

interface SkyBackgroundProps {
  mouseX: number;
  mouseY: number;
}

export const SkyBackground: React.FC<SkyBackgroundProps> = ({ mouseX, mouseY }) => {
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

    // Generate Stars
    const numStars = Math.min(Math.floor((width * height) / 2500), 500);
    const stars = Array.from({ length: numStars }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.5,
      alpha: Math.random(),
      flickerSpeed: Math.random() * 0.02 + 0.005,
      depth: Math.random() * 0.8 + 0.2, // Depth layer factor for parallax
    }));

    // Generate Floating Golden Dust
    const numDust = 40;
    const dustParticles = Array.from({ length: numDust }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 1,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -Math.random() * 0.4 - 0.1,
      alpha: Math.random() * 0.6 + 0.2,
      depth: Math.random() * 1.2 + 0.5,
    }));

    let time = 0;

    const render = () => {
      time += 0.01;
      ctx.clearRect(0, 0, width, height);

      // Deep Midnight Space Gradient
      const spaceGrad = ctx.createRadialGradient(
        width / 2 + (mouseX - 0.5) * 100,
        height * 0.3 + (mouseY - 0.5) * 100,
        50,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.9
      );
      spaceGrad.addColorStop(0, '#0a152e');
      spaceGrad.addColorStop(0.4, '#04091a');
      spaceGrad.addColorStop(1, '#02040a');

      ctx.fillStyle = spaceGrad;
      ctx.fillRect(0, 0, width, height);

      // Volumetric Tricolor Atmospheric Glow
      const saffronGlow = ctx.createRadialGradient(width * 0.2, height * 0.2, 10, width * 0.2, height * 0.2, 400);
      saffronGlow.addColorStop(0, 'rgba(255, 153, 51, 0.08)');
      saffronGlow.addColorStop(1, 'rgba(255, 153, 51, 0)');
      ctx.fillStyle = saffronGlow;
      ctx.fillRect(0, 0, width, height);

      const greenGlow = ctx.createRadialGradient(width * 0.8, height * 0.8, 10, width * 0.8, height * 0.8, 400);
      greenGlow.addColorStop(0, 'rgba(19, 136, 8, 0.08)');
      greenGlow.addColorStop(1, 'rgba(19, 136, 8, 0)');
      ctx.fillStyle = greenGlow;
      ctx.fillRect(0, 0, width, height);

      // Draw Parallax Stars
      stars.forEach((star) => {
        star.alpha += star.flickerSpeed;
        if (star.alpha > 1 || star.alpha < 0.2) star.flickerSpeed = -star.flickerSpeed;

        const offsetX = (mouseX - 0.5) * 40 * star.depth;
        const offsetY = (mouseY - 0.5) * 40 * star.depth;

        ctx.save();
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(star.alpha)})`;
        ctx.beginPath();
        ctx.arc(star.x + offsetX, star.y + offsetY, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Subtle bloom on brighter stars
        if (star.size > 1.4) {
          ctx.fillStyle = `rgba(255, 215, 0, ${Math.abs(star.alpha) * 0.3})`;
          ctx.beginPath();
          ctx.arc(star.x + offsetX, star.y + offsetY, star.size * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // Draw Floating Golden Dust
      dustParticles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -20) p.y = height + 20;
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        const offsetX = (mouseX - 0.5) * 80 * p.depth;
        const offsetY = (mouseY - 0.5) * 80 * p.depth;

        ctx.save();
        ctx.fillStyle = `rgba(255, 215, 0, ${p.alpha * (0.6 + 0.4 * Math.sin(time + p.x))})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#FFD700';
        ctx.beginPath();
        ctx.arc(p.x + offsetX, p.y + offsetY, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mouseX, mouseY]);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
};
