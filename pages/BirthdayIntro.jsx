import '../src/BirthdayPages.css';
import ChapterEffects from '../components/ChapterEffects';

function BirthdayIntro({ onContinue }) {
   return (
      <section className="birthday-page birthday-intro-page">
         <ChapterEffects />

         <div className="birthday-intro-card intro-invitation">
            <div className="birthday-intro-content">
               <div className="intro-emblem" aria-hidden="true">
                  <span className="intro-emblem-ring" />
                  <span className="intro-emblem-star">✦</span>
               </div>

               <p className="birthday-eyebrow">
                  A LITTLE SURPRISE FOR YOU
               </p>

               <h1>
                  There's Something
                  <span>Waiting for You...</span>
               </h1>

               <div className="intro-divider" aria-hidden="true">
                  <span />
                  ✧ ─ ✦ ─ ✧
                  <span />
               </div>

               <p className="birthday-subtitle">
                  Your journey isn't quite over yet. ♡
               </p>

               <button
                  type="button"
                  className="birthday-button intro-continue"
                  onClick={onContinue}
               >
                  Continue <span aria-hidden="true">✦</span>
               </button>
            </div>
         </div>
      </section>
   );
}

export default BirthdayIntro;