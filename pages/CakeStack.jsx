import { useEffect, useRef, useState } from 'react';
import '../src/CakeStack.css';

const WIDTH = 360;
const LAYER_HEIGHT = 25;
const START_WIDTH = 180;
const TARGET = 10;
const BASE = { x: 90, width: START_WIDTH };

const COLORS = [
   '#f5a9c8', '#bda1ff', '#ffcf91', '#91dce8', '#f5a9c8',
   '#c4b5fd', '#ffcf91', '#91dce8', '#f5a9c8', '#ffd782'
];

function freshGame() {
   return {
      phase: 'ready',
      layers: [BASE],
      x: 0,
      width: START_WIDTH,
      direction: 1,
      perfect: 0,
      message: '',
      lastDrop: null
   };
}

function CakeStack({ onBack }) {
   const [game, setGame] = useState(freshGame);
   const [sparks, setSparks] = useState([]);
   const [best, setBest] = useState(() => {
      try {
         return Number(localStorage.getItem('cake-stack-best')) || 0;
      } catch {
         return 0;
      }
   });

   const gameRef = useRef(game);
   const arenaRef = useRef(null);
   const dropLock = useRef(false);
   const sparkId = useRef(0);

   const score = game.layers.length - 1;

   const updateGame = next => {
      gameRef.current = next;
      setGame(next);
   };

   const burst = (x, y) => {
      const id = ++sparkId.current;
      setSparks(prev => [...prev.slice(-7), { id, x, y }]);
   };

   const start = () => {
      dropLock.current = false;
      updateGame({ ...freshGame(), phase: 'playing' });
   };

   const drop = () => {
      const current = gameRef.current;
      if (current.phase !== 'playing' || dropLock.current) return;

      dropLock.current = true;

      const top = current.layers[current.layers.length - 1];
      const left = Math.max(current.x, top.x);
      const right = Math.min(
         current.x + current.width,
         top.x + top.width
      );

      let width = right - left;
      let x = left;

      if (width <= 0) {
         updateGame({
            ...current,
            phase: 'lost',
            message: 'Missed it!'
         });
         return;
      }

      const perfect = Math.abs(current.x - top.x) <= 5;

      if (perfect) {
         x = top.x;
         width = top.width;
      }

      const layers = [...current.layers, { x, width }];
      const nextScore = layers.length - 1;
      const won = nextScore >= TARGET;

      const next = {
         ...current,
         layers,
         x: 0,
         width,
         direction: nextScore % 2 === 0 ? 1 : -1,
         perfect: current.perfect + (perfect ? 1 : 0),
         phase: won ? 'won' : 'playing',
         message: won ? 'Cake complete!' : perfect ? 'Perfect!' : 'Nice!',
         lastDrop: { id: Date.now(), perfect }
      };

      next.x = next.direction === 1 ? 0 : WIDTH - width;

      updateGame(next);

      setBest(prev => {
         const record = Math.max(prev, nextScore);
         try {
            localStorage.setItem('cake-stack-best', String(record));
         } catch {
            // Game tetap bisa dimainkan tanpa penyimpanan lokal.
         }
         return record;
      });

      window.setTimeout(() => {
         dropLock.current = false;
      }, 220);
   };

   useEffect(() => {
      let frame;
      let lastTime;

      const animate = time => {
         const current = gameRef.current;

         if (current.phase === 'playing' && lastTime != null) {
            const dt = Math.min((time - lastTime) / 1000, 0.05);
            const speed = 95 + (current.layers.length - 1) * 15;

            let x = current.x + current.direction * speed * dt;
            let direction = current.direction;
            const maxX = WIDTH - current.width;

            if (x >= maxX) {
               x = maxX;
               direction = -1;
            } else if (x <= 0) {
               x = 0;
               direction = 1;
            }

            updateGame({ ...current, x, direction });
         }

         lastTime = time;
         frame = requestAnimationFrame(animate);
      };

      frame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(frame);
   }, []);

   useEffect(() => {
      const handleKey = event => {
         if (event.code !== 'Space' || event.repeat) return;
         if (event.target.closest('button, input, textarea')) return;

         if (gameRef.current.phase === 'playing') {
            event.preventDefault();
            drop();
         }
      };

      window.addEventListener('keydown', handleKey);
      return () => window.removeEventListener('keydown', handleKey);
   }, []);

   const handleArenaClick = event => {
      const rect = arenaRef.current.getBoundingClientRect();
      burst(
         ((event.clientX - rect.left) / rect.width) * 100,
         ((event.clientY - rect.top) / rect.height) * 100
      );
      drop();
   };

   const renderLayer = (layer, index, moving = false) => (
      <div
         key={moving ? 'moving' : index}
         className={`cake-layer ${moving ? 'is-moving' : ''}`}
         style={{
            left: `${layer.x / WIDTH * 100}%`,
            width: `${layer.width / WIDTH * 100}%`,
            bottom: `${26 + index * LAYER_HEIGHT}px`,
            '--cake-color': COLORS[index % COLORS.length]
         }}
      >
         <div className="cake-icing" />
      </div>
   );

   return (
      <section className="cake-game-page">
         <div className="cake-game-card">
            <button
               type="button"
               className="cake-back"
               onClick={onBack}
            >
               ← Back to Adventure
            </button>

            <p className="cake-eyebrow">✦ MINI GAME ✦</p>
            <h1>Cake Stack <span>Challenge</span></h1>

            <div className="cake-stats">
               <div>Layers <strong>{score}/{TARGET}</strong></div>
               <div>Best <strong>{best}</strong></div>
               <div>Perfect <strong>{game.perfect}</strong></div>
            </div>

            <div
               ref={arenaRef}
               className={`cake-arena ${game.phase === 'playing' ? 'can-drop' : ''}`}
               onClick={handleArenaClick}
               role="button"
               tabIndex={game.phase === 'playing' ? 0 : -1}
               aria-label="Drop cake layer"
               onKeyDown={event => {
                  if (event.code === 'Space' || event.key === 'Enter') {
                     event.preventDefault();
                     drop();
                  }
               }}
            >
               <div className="cake-orbit orbit-one" />
               <div className="cake-orbit orbit-two" />

               {game.layers.map((layer, index) =>
                  renderLayer(layer, index)
               )}

               {game.phase === 'playing' &&
                  renderLayer(
                     { x: game.x, width: game.width },
                     game.layers.length,
                     true
                  )
               }

               <div className="cake-plate" />

               {game.phase === 'won' && (
                  <div className="cake-candles" aria-hidden="true">
                     🕯️ 🕯️ 🕯️
                  </div>
               )}

               {game.phase === 'playing' && game.message && (
                  <div
                     key={game.lastDrop?.id}
                     className={`cake-pop ${game.lastDrop?.perfect ? 'perfect' : ''}`}
                  >
                     {game.message}
                  </div>
               )}

               {sparks.map(spark => (
                  <div
                     key={spark.id}
                     className="cake-burst"
                     style={{ left: `${spark.x}%`, top: `${spark.y}%` }}
                     onAnimationEnd={() =>
                        setSparks(prev => prev.filter(s => s.id !== spark.id))
                     }
                  >
                     {Array.from({ length: 8 }, (_, i) => (
                        <i
                           key={i}
                           style={{
                              '--dx': `${Math.cos(i * Math.PI / 4) * 38}px`,
                              '--dy': `${Math.sin(i * Math.PI / 4) * 38}px`
                           }}
                        >✦</i>
                     ))}
                  </div>
               ))}

               {game.phase !== 'playing' && (
                  <div className="cake-overlay">
                     <div className="cake-overlay-content">
                        <div className="cake-icon">
                           {game.phase === 'won' ? '🏆' : game.phase === 'lost' ? '✨' : '🎂'}
                        </div>

                        <h2>
                           {game.phase === 'won'
                              ? 'You did it!'
                              : game.phase === 'lost'
                                 ? 'Almost there!'
                                 : 'Ready to stack?'}
                        </h2>

                        <p>
                           {game.phase === 'ready'
                              ? 'Tap at the right moment to build a 10-layer cake.'
                              : `You stacked ${score} layers with ${game.perfect} perfect drops.`}
                        </p>

                        <button
                           type="button"
                           className="cake-action"
                           onClick={event => {
                              event.stopPropagation();
                              start();
                           }}
                        >
                           {game.phase === 'ready' ? 'Start Game ✦' : 'Play Again ↻'}
                        </button>
                     </div>
                  </div>
               )}
            </div>

            <p className="cake-hint" aria-live="polite">
               {game.phase === 'playing'
                  ? 'Tap the cake area or press Space to drop.'
                  : 'Align each layer. Aim for a perfect drop!'}
            </p>

            {game.phase === 'playing' && (
               <button
                  type="button"
                  className="cake-action cake-drop"
                  onClick={drop}
               >
                  Drop Layer ✦
               </button>
            )}
         </div>
      </section>
   );
}

export default CakeStack;