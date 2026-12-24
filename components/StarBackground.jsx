import { useEffect, useRef } from 'react';

function StarBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let W, H;
    let stars = [];
    let shootingStars = [];
    let animationId;

    function size() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;

      stars = Array.from(
        { length: Math.min(240, (W * H / 5500) | 0) },
        () => ({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 1.3 + 0.3,
          p: Math.random() * 6.3,
          s: Math.random() * 0.03 + 0.005
        })
      );
    }

    function animate() {
      ctx.clearRect(0, 0, W, H);

      for (const star of stars) {
        star.p += star.s;

        ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(star.p));
        ctx.fillStyle = '#fff';

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, 6.3);
        ctx.fill();
      }

      if (Math.random() < 0.006) {
        shootingStars.push({
          x: Math.random() * W * 0.8,
          y: Math.random() * H * 0.4,
          l: 0
        });
      }

      shootingStars = shootingStars.filter(star => star.l < 45);

      for (const star of shootingStars) {
        star.l++;
        star.x += 10;
        star.y += 5;

        ctx.globalAlpha = 1 - star.l / 45;
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1.5;

        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(star.x - 50, star.y - 25);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(animate);
    }

    size();
    window.addEventListener('resize', size);

    animate();

    return () => {
      window.removeEventListener('resize', size);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="sky"
    />
  );
}

export default StarBackground;