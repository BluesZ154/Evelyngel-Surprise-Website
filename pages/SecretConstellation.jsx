import { useState } from 'react';
import '../src/SecretConstellation.css';

const stars = [
   [27, 25], [35, 15], [43, 26], [57, 26],
   [65, 15], [73, 25], [76, 44], [70, 62],
   [58, 72], [50, 76], [42, 72], [30, 62],
   [24, 44], [38, 43], [44, 48], [56, 48],
   [62, 43]
];

function ConstellationLines({ edges }) {
   return (
      <svg
         className="constellation-lines"
         viewBox="0 0 100 100"
         preserveAspectRatio="none"
         aria-hidden="true"
      >
         {edges.map(([from, to]) => (
            <line
               key={`${from}-${to}`}
               x1={stars[from][0]}
               y1={stars[from][1]}
               x2={stars[to][0]}
               y2={stars[to][1]}
               pathLength="1"
            />
         ))}
      </svg>
   );
}

function ConstellationPreview({ edges, selected }) {
   return (
      <div className="constellation-sky secret-preview">
         <ConstellationLines edges={edges} />

         {selected.map(index => (
            <span
               key={index}
               className="preview-star"
               style={{
                  left: `${stars[index][0]}%`,
                  top: `${stars[index][1]}%`
               }}
            >
               ✦
            </span>
         ))}
      </div>
   );
}

function SecretConstellation({ onBack }) {
   const [stage, setStage] = useState('build');
   const [history, setHistory] = useState([]);
   const [name, setName] = useState('My 17th Star');
   const [error, setError] = useState('');

   const selected = [...new Set(history)];
   const activeStar = history[history.length - 1];

   const edges = [];

   for (let i = 1; i < history.length; i++) {
      const from = history[i - 1];
      const to = history[i];

      const alreadyConnected = edges.some(
         ([a, b]) =>
            (a === from && b === to) ||
            (a === to && b === from)
      );

      if (from !== to && !alreadyConnected) {
         edges.push([from, to]);
      }
   }

   const pickStar = index => {
      setHistory(prev => {
         if (prev[prev.length - 1] === index) return prev;
         return [...prev, index];
      });
   };

   const undo = () => {
      setHistory(prev => prev.slice(0, -1));
      setStage('build');
      setError('');
   };

   const reset = () => {
      setHistory([]);
      setStage('build');
      setError('');
   };

   const savePNG = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 1500;

      const ctx = canvas.getContext('2d');

      if (!ctx) {
         setError('PNG export is unavailable in this browser.');
         return;
      }

      const bg = ctx.createLinearGradient(0, 0, 1200, 1500);
      bg.addColorStop(0, '#0b0820');
      bg.addColorStop(0.55, '#241449');
      bg.addColorStop(1, '#673a9b');

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1200, 1500);

      for (let i = 0; i < 220; i++) {
         const x = (i * 173 + 41) % 1200;
         const y = (i * 283 + 67) % 1500;

         ctx.fillStyle = `rgba(235, 218, 255, ${0.2 + (i % 5) * 0.12})`;
         ctx.beginPath();
         ctx.arc(x, y, 1 + (i % 3), 0, Math.PI * 2);
         ctx.fill();
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = '#e9d5ff';
      ctx.font = '24px sans-serif';
      ctx.fillText('THE 17TH STAR', 600, 145);

      const getPoint = index => [
         100 + stars[index][0] * 10,
         220 + stars[index][1] * 10
      ];

      ctx.shadowColor = '#ffcb83';
      ctx.shadowBlur = 24;
      ctx.strokeStyle = '#ffe1a8';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';

      edges.forEach(([from, to]) => {
         const [x1, y1] = getPoint(from);
         const [x2, y2] = getPoint(to);

         ctx.beginPath();
         ctx.moveTo(x1, y1);
         ctx.lineTo(x2, y2);
         ctx.stroke();
      });

      ctx.fillStyle = '#fff0c5';
      ctx.font = '38px sans-serif';

      selected.forEach(index => {
         const [x, y] = getPoint(index);
         ctx.fillText('✦', x, y + 12);
      });

      ctx.shadowBlur = 0;
      ctx.fillStyle = '#fff0dc';
      ctx.font = 'bold 62px Georgia';
      ctx.fillText(name.trim() || 'My 17th Star', 600, 1150, 1000);

      ctx.fillStyle = '#e0c9ff';
      ctx.font = '30px sans-serif';
      ctx.fillText('A constellation made by you', 600, 1220);

      ctx.font = '24px sans-serif';
      ctx.fillText(`✦  ${selected.length} / 17 stars  ✦`, 600, 1350);

      const link = document.createElement('a');
      link.download = 'my-17th-star.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
   };

   return (
      <section className="secret-page">
         <div
            className={`secret-panel ${stage === 'name' ? 'secret-panel--name' : ''}`}
            key={stage}
         >
            <button
               type="button"
               className="secret-back"
               onClick={onBack}
            >
               ← Back to Adventure
            </button>

            {stage === 'build' && (
               <>
                  <p className="secret-eyebrow">✦ SECRET UNLOCKED ✦</p>
                  <h1>Build Your <span>Constellation</span></h1>

                  <p className="secret-description">
                     Connect all 17 stars. Tap a previous star to branch off
                     and create your own shape.
                  </p>

                  <div className="constellation-sky">
                     <ConstellationLines edges={edges} />

                     {stars.map(([x, y], index) => {
                        const order = selected.indexOf(index);
                        const isActive = activeStar === index;

                        return (
                           <button
                              key={index}
                              type="button"
                              className={`constellation-star ${order >= 0 ? 'is-selected' : ''}`}
                              style={{
                                 left: `${x}%`,
                                 top: `${y}%`,
                                 '--star-delay': `${index * 0.12}s`,
                                 ...(isActive && {
                                    background: 'rgba(255, 220, 164, 0.2)',
                                    outline: '2px solid #ffdda2'
                                 })
                              }}
                              aria-label={`Star ${index + 1}`}
                              aria-pressed={isActive}
                              onClick={() => pickStar(index)}
                           >
                              <span>✦</span>
                              {order >= 0 && <small>{order + 1}</small>}
                           </button>
                        );
                     })}
                  </div>

                  <div className="secret-controls">
                     <span className="secret-counter" aria-live="polite">
                        ✦ {selected.length} / 17
                     </span>

                     <button
                        className="secret-secondary"
                        onClick={undo}
                        disabled={!history.length}
                     >
                        ↶ Undo
                     </button>

                     <button
                        className="birthday-button"
                        disabled={selected.length < 2}
                        onClick={() => setStage('name')}
                     >
                        Complete ✦
                     </button>
                  </div>
               </>
            )}

            {stage === 'name' && (
               <>
                  <p className="secret-eyebrow">✦ CONSTELLATION COMPLETE ✦</p>
                  <h1>Name Your <span>Constellation</span></h1>

                  <ConstellationPreview
                     edges={edges}
                     selected={selected}
                  />

                  <label className="secret-label" htmlFor="constellation-name">
                     Give your constellation a name
                  </label>

                  <input
                     id="constellation-name"
                     className="secret-name"
                     value={name}
                     maxLength={40}
                     onChange={event => setName(event.target.value)}
                  />

                  <div className="secret-controls">
                     <button
                        className="secret-secondary"
                        onClick={() => setStage('build')}
                     >
                        ↶ Edit stars
                     </button>

                     <button
                        className="birthday-button"
                        onClick={() => setStage('card')}
                     >
                        Create My Card ✦
                     </button>
                  </div>
               </>
            )}

            {stage === 'card' && (
               <>
                  <p className="secret-eyebrow">✦ YOUR KEEPSAKE ✦</p>

                  <div className="secret-keepsake">
                     <h1>{name.trim() || 'My 17th Star'}</h1>

                     <ConstellationPreview
                        edges={edges}
                        selected={selected}
                     />

                     <p>A constellation made by you</p>
                  </div>

                  <div className="secret-controls">
                     <button className="secret-secondary" onClick={reset}>
                        Draw Again
                     </button>

                     <button className="birthday-button" onClick={savePNG}>
                        Save PNG ↓
                     </button>
                  </div>

                  {error && <p role="alert">{error}</p>}
               </>
            )}
         </div>
      </section>
   );
}

export default SecretConstellation;