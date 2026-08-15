import React, { useEffect, useRef } from 'react';

interface ThreeDFlagCanvasProps {
  hoistProgress?: number;
}

export const ThreeDFlagCanvas: React.FC<ThreeDFlagCanvasProps> = ({ hoistProgress = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.04;
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      const flagW = width * 0.88;
      const flagH = height * 0.78;
      const startX = (width - flagW) / 2;
      const startY = (height - flagH) / 2 - hoistProgress * 15;

      const stripeH = flagH / 3;
      const cols = 40;
      const colW = flagW / cols;

      const stripes = [
        { topColor: '#FFB366', midColor: '#FF9933', botColor: '#CC5200', y: startY },
        { topColor: '#FFFFFF', midColor: '#F1F5F9', botColor: '#CBD5E1', y: startY + stripeH },
        { topColor: '#4ADE80', midColor: '#138808', botColor: '#083803', y: startY + stripeH * 2 },
      ];

      stripes.forEach((stripe) => {
        ctx.save();

        for (let i = 0; i < cols; i++) {
          const x1 = startX + i * colW;
          const x2 = x1 + colW + 1;

          const waveFactor = 0.15 + (i / cols) * 0.85;
          const wave1 = Math.sin(time * 2 + i * 0.2) * 12 * waveFactor;
          const wave2 = Math.cos(time * 3 + i * 0.15) * 6 * waveFactor;
          const yOffset1 = wave1 + wave2;

          const nextWaveFactor = 0.15 + ((i + 1) / cols) * 0.85;
          const nextWave1 = Math.sin(time * 2 + (i + 1) * 0.2) * 12 * nextWaveFactor;
          const nextWave2 = Math.cos(time * 3 + (i + 1) * 0.15) * 6 * nextWaveFactor;
          const yOffset2 = nextWave1 + nextWave2;

          const slope = (yOffset2 - yOffset1) / colW;
          const lightIntensity = Math.min(Math.max(0.5 + slope * 1.8, 0.2), 1.4);

          const grad = ctx.createLinearGradient(x1, stripe.y, x1, stripe.y + stripeH);
          grad.addColorStop(0, stripe.topColor);
          grad.addColorStop(0.5, stripe.midColor);
          grad.addColorStop(1, stripe.botColor);

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(x1, stripe.y + yOffset1);
          ctx.lineTo(x2, stripe.y + yOffset2);
          ctx.lineTo(x2, stripe.y + stripeH + yOffset2);
          ctx.lineTo(x1, stripe.y + stripeH + yOffset1);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle =
            slope > 0
              ? `rgba(255, 255, 255, ${Math.min((lightIntensity - 0.5) * 0.5, 0.45)})`
              : `rgba(0, 0, 0, ${Math.min((0.5 - lightIntensity) * 0.6, 0.5)})`;
          ctx.beginPath();
          ctx.moveTo(x1, stripe.y + yOffset1);
          ctx.lineTo(x2, stripe.y + yOffset2);
          ctx.lineTo(x2, stripe.y + stripeH + yOffset2);
          ctx.lineTo(x1, stripe.y + stripeH + yOffset1);
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();
      });

      // Render Ashoka Chakra
      const chakraCenterX = startX + flagW / 2;
      const chakraCenterColIndex = Math.floor(cols / 2);
      const chakraWaveFactor = 0.15 + (chakraCenterColIndex / cols) * 0.85;
      const chakraYOffset =
        Math.sin(time * 2 + chakraCenterColIndex * 0.2) * 12 * chakraWaveFactor +
        Math.cos(time * 3 + chakraCenterColIndex * 0.15) * 6 * chakraWaveFactor;

      const chakraCenterY = startY + stripeH * 1.5 + chakraYOffset;
      const chakraRadius = stripeH * 0.38;

      ctx.save();
      ctx.translate(chakraCenterX, chakraCenterY);

      ctx.lineWidth = 3;
      ctx.strokeStyle = '#000080';
      ctx.shadowBlur = 8;
      ctx.shadowColor = 'rgba(0, 0, 128, 0.8)';
      ctx.beginPath();
      ctx.arc(0, 0, chakraRadius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#000080';
      ctx.beginPath();
      ctx.arc(0, 0, chakraRadius * 0.16, 0, Math.PI * 2);
      ctx.fill();

      ctx.lineWidth = 1.8;
      for (let s = 0; s < 24; s++) {
        const angle = (s * Math.PI * 2) / 24;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(angle) * chakraRadius, Math.sin(angle) * chakraRadius);
        ctx.stroke();

        const dotRadius = chakraRadius * 0.04;
        const dotX = Math.cos(angle + Math.PI / 24) * (chakraRadius * 0.94);
        const dotY = Math.sin(angle + Math.PI / 24) * (chakraRadius * 0.94);
        ctx.beginPath();
        ctx.arc(dotX, dotY, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [hoistProgress]);

  return (
    <div className="relative w-full max-w-xs sm:max-w-md md:max-w-xl h-44 sm:h-56 md:h-72 mx-auto flex items-center justify-center filter drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)]">
      <canvas
        ref={canvasRef}
        width={500}
        height={320}
        className="w-full h-full object-contain pointer-events-none"
      />
    </div>
  );
};
