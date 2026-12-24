const planets = [
   { image: 'Mercury', glow: '#c4c8df', rx: 108, ry: 52, duration: 90 },
   { image: 'Venus', glow: '#ffbd66', rx: 144, ry: 69, duration: 120 },
   { image: 'Earth', glow: '#65caff', rx: 180, ry: 86, duration: 150 },
   { image: 'Mars', glow: '#ff795c', rx: 216, ry: 104, duration: 180 },
   { image: 'Jupiter', glow: '#f2bd91', rx: 252, ry: 121, duration: 220 },
   { image: 'Saturn', glow: '#ffd2a0', rx: 288, ry: 138, duration: 260 },
   { image: 'Uranus', glow: '#7ce7ff', rx: 324, ry: 155, duration: 300 },
   { image: 'Neptune', glow: '#638cff', rx: 360, ry: 172, duration: 350 }
];

function Map({ seen, onSelect, onOpen, onHub }) {
   const cx = 400;
   const cy = 250;

   return (
      <section className="sc">
         <div className="prog">
            {seen.size} / 8 Stars Discovered
            <i>
               <b style={{ width: `${(seen.size / 8) * 100}%` }} />
            </i>
         </div>

         <svg className="map" viewBox="0 0 800 500">
            <defs>
               {planets.map(({ rx, ry }, i) => (
                  <path
                     key={i}
                     id={`orbit-track-${i}`}
                     d={`M ${cx + rx} ${cy}
                        A ${rx} ${ry} 0 1 1 ${cx - rx} ${cy}
                        A ${rx} ${ry} 0 1 1 ${cx + rx} ${cy}`}
                  />
               ))}
            </defs>

            {planets.map(({ rx, ry }, i) => (
               <ellipse
                  key={`orbit-${i}`}
                  className="orbit-line"
                  cx={cx}
                  cy={cy}
                  rx={rx}
                  ry={ry}
                  fill="none"
               />
            ))}

            <g
               className="node"
               style={{ cursor: 'pointer' }}
               onClick={onHub}
            >
               <image
                  className="sun-image"
                  href="/images/Sun.png"
                  x={cx - 65}
                  y={cy - 65}
                  width="130"
                  height="130"
                  preserveAspectRatio="xMidYMid meet"
               />
            </g>

            {planets.map(({ image, glow, duration }, i) => {
               const size = seen.has(i) ? 88 : 78;
               const start = (i * 0.137 + 0.08) % 1;

               return (
                  <g
                     key={image}
                     className="node"
                     style={{ cursor: 'pointer' }}
                     onClick={() => onSelect(i)}
                  >
                     <animateMotion
                        dur={`${duration}s`}
                        begin={`${-start * duration}s`}
                        repeatCount="indefinite"
                        calcMode="paced"
                     >
                        <mpath href={`#orbit-track-${i}`} />
                     </animateMotion>

                     <image
                        className="planet-image"
                        href={`/images/${image}.png`}
                        x={-size / 2}
                        y={-size / 2}
                        width={size}
                        height={size}
                        preserveAspectRatio="xMidYMid meet"
                        style={{ '--planet-glow': glow }}
                     />

                     <text
                        x={0}
                        y={4}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="600"
                        fill="#fff"
                        stroke="#1b1240"
                        strokeWidth="3"
                        paintOrder="stroke"
                        pointerEvents="none"
                     >
                        {i + 1}
                     </text>
                  </g>
               );
            })}
         </svg>

         <div className="await">Your universe awaits… ♡</div>

         <div className="foot" style={{ left: 'auto', right: '6vw' }}>
            <button className="btn" onClick={onOpen}>
               Open Map ↓
            </button>
         </div>
      </section>
   );
}

export default Map;