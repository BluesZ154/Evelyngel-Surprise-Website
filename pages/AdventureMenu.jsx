import { useEffect, useRef, useState } from 'react';
import '../src/AdventureMenu.css';

function ConstellationArt() {
   const stars = [
      [48, 84], [108, 38], [166, 81], [249, 43],
      [294, 124], [244, 182], [145, 154], [54, 151]
   ];

   const links = [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
      [5, 6], [6, 7], [7, 0], [2, 6]
   ];

   return (
      <svg className="adventure-art" viewBox="0 0 340 210" aria-hidden="true">
         <ellipse cx="170" cy="120" rx="157" ry="47"
            transform="rotate(-17 170 120)"
            fill="none" stroke="#bc8dff" opacity=".35" />

         {links.map(([a, b], i) => (
            <line key={i}
               className="adventure-link"
               x1={stars[a][0]} y1={stars[a][1]}
               x2={stars[b][0]} y2={stars[b][1]}
               stroke="#ffe1a6" strokeWidth="1.8"
               style={{ animationDelay: `${i * 0.15}s` }} />
         ))}

         {stars.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
               <path
                  d="M0 -15 Q3 -3 15 0 Q3 3 0 15 Q-3 3 -15 0 Q-3 -3 0 -15Z"
                  fill="#ffe3a9"
                  className="adventure-star"
                  style={{ animationDelay: `${-i * 0.4}s` }} />
            </g>
         ))}
      </svg>
   );
}

function CakeArt() {
   return (
      <svg className="adventure-art" viewBox="0 0 340 210" aria-hidden="true">
         <defs>
            <linearGradient id="cake-side" x1="0" y1="0" x2="1" y2="1">
               <stop stopColor="#e6a5db" />
               <stop offset="1" stopColor="#9553a9" />
            </linearGradient>
            <linearGradient id="cake-icing" x1="0" y1="0" x2="0" y2="1">
               <stop stopColor="#e6b7ff" />
               <stop offset="1" stopColor="#a35de3" />
            </linearGradient>
         </defs>

         <ellipse cx="170" cy="123" rx="132" ry="32"
            transform="rotate(-18 170 123)"
            fill="none" stroke="#d6a2ff" opacity=".45" />

         <path d="M95 102 Q170 78 245 102 V162
            C245 198 95 198 95 162Z" fill="url(#cake-side)" />

         <path d="M95 139 Q107 130 120 140 T145 140 T170 140
            T195 140 T220 140 T245 139 V151
            Q170 184 95 151Z" fill="#ffe1d7" />

         <ellipse cx="170" cy="103" rx="75" ry="25" fill="#f6d5ff" />

         <path d="M95 103 Q170 138 245 103 V115
            Q235 137 222 122 Q211 146 196 128
            Q181 151 166 130 Q151 146 137 126
            Q122 140 111 120 Q101 126 95 115Z"
            fill="url(#cake-icing)" />

         <ellipse cx="170" cy="97" rx="52" ry="16" fill="#b975f1" />

         <path className="adventure-cake-star"
            d="M170 27 L180 45 L201 49 L185 64 L188 84
            L170 74 L152 84 L155 64 L139 49 L160 45Z"
            fill="#ffda91" stroke="#ffe9b6" strokeWidth="2" />

         <path d="M45 155 Q56 178 159 152 T291 87"
            fill="none" stroke="#ffdaaa" strokeWidth="3" />
      </svg>
   );
}

function AdventureMenu({ onSecret, onCake, onFinish }) {
   const [burst, setBurst] = useState(null);
   const timer = useRef(null);

   useEffect(() => () => clearTimeout(timer.current), []);

   function chooseAdventure(action) {
      if (timer.current !== null) return;

      setBurst(Date.now());
      timer.current = setTimeout(() => {
         timer.current = null;
         action?.();
      }, 220);
   }

   function sparkle(event) {
      if (timer.current !== null) return;

      const rect = event.currentTarget.getBoundingClientRect();
      setBurst({
         id: Date.now(),
         x: event.clientX - rect.left,
         y: event.clientY - rect.top
      });
   }

   return (
      <section className="adventure-page">
         <header className="adventure-header">
            <div className="adventure-eyebrow">
               ✦ &nbsp; CHOOSE YOUR ADVENTURE &nbsp; ✦
            </div>
            <h1>What shall we do <span>next?</span></h1>
            <p>Explore the stars or try a fun challenge!</p>
         </header>

         <div className="adventure-grid">
            {[
               {
                  title: '✦ Secret Constellation',
                  description: 'Connect the stars and create your own constellation.',
                  label: 'Start Drawing ✦',
                  art: <ConstellationArt />,
                  action: onSecret
               },
               {
                  title: '🎮 Cake Stack Challenge',
                  description: 'Stack the cakes perfectly and reach the highest tower!',
                  label: 'Play Now ✦',
                  art: <CakeArt />,
                  action: onCake
               }
            ].map((card, i) => (
               <article className="adventure-card" key={card.title}>
                  {card.art}
                  <h2>{card.title}</h2>
                  <p>{card.description}</p>
                  <button type="button" onClick={() => chooseAdventure(card.action)}>
                     {card.label}
                  </button>
               </article>
            ))}
         </div>

         <div className="adventure-divider" aria-hidden="true">──── ✦ ────</div>

         <button
            type="button"
            className="adventure-finish"
            onClick={onFinish}
         >
            Continue to Next Page →
         </button>

         {burst && typeof burst === 'object' && (
            <div
               key={burst.id}
               className="adventure-click-burst"
               style={{ left: burst.x, top: burst.y }}
               aria-hidden="true"
            >
               {Array.from({ length: 8 }, (_, i) => (
                  <span key={i} style={{ '--angle': `${i * 45}deg` }}>✦</span>
               ))}
            </div>
         )}
      </section>
   );
}

export default AdventureMenu;