import { useEffect, useRef, useState } from 'react';
import '../src/BirthdayPages.css';
import ChapterEffects from '../components/ChapterEffects';
import Modal from '../components/Modal';

const colors = ['#f9a8d4', '#c4b5fd', '#fde68a', '#93c5fd', '#f0abfc'];

const confetti = Array.from({ length: 60 }, (_, i) => ({
   left: `${(i * 37) % 100}%`,
   delay: `${-(i % 12) * 0.45}s`,
   duration: `${3 + (i % 5) * 0.4}s`,
   color: colors[i % colors.length]
}));

const balloons = Array.from({ length: 9 }, (_, i) => ({
   id: i,
   left: `${4 + i * 11}%`,
   delay: `${-i * 1.3}s`,
   duration: `${9 + (i % 4) * 1.5}s`,
   color: colors[i % colors.length],
   size: `${48 + (i % 3) * 10}px`
}));

function Celebration({ onContinue, onSkip }) {
   const [popped, setPopped] = useState([]);
   const [burst, setBurst] = useState(null);
   const [showMessage, setShowMessage] = useState(true);
   const timer = useRef(null);

   const allBalloonsPopped = popped.length === balloons.length;

   useEffect(() => () => clearTimeout(timer.current), []);

   function popBalloon(id) {
      setPopped(prev => prev.includes(id) ? prev : [...prev, id]);
      setBurst(id);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setBurst(null), 700);
   }

   function resetBalloons() {
      clearTimeout(timer.current);
      setPopped([]);
      setBurst(null);
   }

   return (
      <section className="birthday-page celebration-page">
         <ChapterEffects />

         <Modal
            isOpen={showMessage}
            onClose={() => setShowMessage(false)}
            closeOnOverlay={false}
         >
            <div className="balloon-message">
               <div className="balloon-message-icon" aria-hidden="true">
                  🎈
               </div>

               <h2>Pop the Balloons!</h2>

               <p>
                  Pop all the balloons to unlock your next adventure.
                  A surprise awaits!
               </p>
               
               <button
                  type="button"
                  className="birthday-button"
                  onClick={() => setShowMessage(false)}
               >
                  Start ✦
               </button>
            </div>
         </Modal>

         <div className="celebration-confetti" aria-hidden="true">
            {confetti.map((piece, i) => (
               <span
                  key={i}
                  style={{
                     left: piece.left,
                     backgroundColor: piece.color,
                     animationDelay: piece.delay,
                     animationDuration: piece.duration
                  }}
               />
            ))}
         </div>

         <div className="party-balloon-field">
            {balloons.map(balloon => (
               <div
                  key={balloon.id}
                  className="party-balloon-track"
                  style={{
                     left: balloon.left,
                     '--balloon-color': balloon.color,
                     '--balloon-size': balloon.size,
                     animationDelay: balloon.delay,
                     animationDuration: balloon.duration
                  }}
               >
                  {!popped.includes(balloon.id) && (
                     <button
                        type="button"
                        className="party-balloon"
                        aria-label={`Pecahkan balon ${balloon.id + 1}`}
                        onClick={() => popBalloon(balloon.id)}
                     >
                        <span className="party-balloon-string" />
                     </button>
                  )}

                  {burst === balloon.id && (
                     <span className="party-balloon-burst" aria-hidden="true">
                        ✦ · ✧
                     </span>
                  )}
               </div>
            ))}
         </div>

         <div className="birthday-intro-card celebration-card intro-invitation">
            <div className="celebration-content">
               <div className="celebration-icon" aria-hidden="true">✦</div>
               <div className="party-eyebrow">A LITTLE CELEBRATION</div>

               <h1>Happy 17th <span>Birthday!</span></h1>

               <div className="birthday-divider" aria-hidden="true">
                  ✧ ─ ✦ ─ ✧
               </div>

               <p className="birthday-subtitle">
                  Here's to new adventures, beautiful memories,
                  and all the wishes yet to come.
               </p>

               {allBalloonsPopped ? (
                  <div className="secret-unlocked" role="status">
                     <span className="secret-unlocked-star" aria-hidden="true">
                        ✦
                     </span>

                     <strong>Adventure Unlocked!</strong>

                     <p>Choose your next adventure.</p>

                     <button
                        type="button"
                        className="birthday-button"
                        onClick={onContinue}
                     >
                        Choose Adventure ✦
                     </button>
                  </div>
               ) : (
                  <button
                     type="button"
                     className="birthday-button"
                     onClick={onSkip}
                  >
                     Skip ✦
                  </button>
               )}

               <button
                  type="button"
                  className="party-replay"
                  onClick={resetBalloons}
                  disabled={popped.length === 0}
               >
                  {popped.length === 0
                     ? 'Tap a balloon to pop it!'
                     : `Balloons popped: ${popped.length}/${balloons.length} · Reset`}
               </button>
            </div>
         </div>
      </section>
   );
}

export default Celebration;