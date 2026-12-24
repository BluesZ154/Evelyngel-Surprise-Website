function Finale({ name = 'Nama Dia', onAgain }) {
   const points = [
     [40, 170],
     [90, 120],
     [150, 150],
     [210, 80],
     [270, 120],
     [320, 60],
     [360, 130]
   ];
 
   return (
     <section className="sc">
       <div
         className="ctr row"
         style={{ flexDirection: 'column', gap: 0 }}
       >
         <svg
           viewBox="0 0 740 260"
           style={{ width: 'min(640px, 100%)' }}
         >
           {points.map((point, index) => (
             <g key={index}>
               {index > 0 && (
                 <line
                   x1={points[index - 1][0] * 2}
                   y1={points[index - 1][1] * 1.4}
                   x2={point[0] * 2}
                   y2={point[1] * 1.4}
                   stroke="#ffd69a99"
                 />
               )}
 
               <circle
                 cx={point[0] * 2}
                 cy={point[1] * 1.4}
                 r="5"
                 fill="#ffd69a"
               />
             </g>
           ))}
         </svg>
 
         <h2
           className="big"
           style={{ color: 'var(--gold)', marginTop: -30 }}
         >
           Happy Sweet Seventeen,
           <br />
           {name}! ♡
         </h2>
 
         <p>
           17 years of being you,
           <br />
           and countless more years of discovering who you can be.
         </p>
 
         <div style={{ marginTop: 12 }}>
           <button className="btn" onClick={onAgain}>
             Explore Again ↻
           </button>
         </div>
       </div>
     </section>
   );
 }
 
 export default Finale;