import { useEffect, useRef } from 'react';
import '../src/ChapterEffects.css';

export default function ChapterEffects() {
   const layer = useRef(null);

   useEffect(() => {
      const container = layer.current;
      const timers = new Set();

      function burst(e) {
         if (e.pointerType === 'mouse' && e.button !== 0) return;

         const rect = container.getBoundingClientRect();
         const x = e.clientX - rect.left;
         const y = e.clientY - rect.top;

         for (let i = 0; i < 8; i++) {
            const star = document.createElement('span');
            const angle = (i / 8) * Math.PI * 2;
            const distance = 35 + Math.random() * 35;

            star.className = 'chapter-burst-star';
            star.textContent = '✦';
            star.style.left = `${x}px`;
            star.style.top = `${y}px`;
            star.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
            star.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);

            container.appendChild(star);

            const timer = setTimeout(() => {
               star.remove();
               timers.delete(timer);
            }, 700);

            timers.add(timer);
         }
      }

      window.addEventListener('pointerdown', burst);

      return () => {
         window.removeEventListener('pointerdown', burst);
         timers.forEach(clearTimeout);
         container.replaceChildren();
      };
   }, []);

   return <div ref={layer} className="chapter-effects" aria-hidden="true" />;
}