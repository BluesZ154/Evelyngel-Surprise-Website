import '../src/BirthdayPages.css';

function Intro({ onExplore }) {
   return (
      <section className="sc intro-universe">
         <div className="row ctr intro-universe-content" style={{ gap: 0 }}>

         <div className="intro-star-emblem" aria-hidden="true">
            <span className="emblem-main">✦</span>
            <span className="emblem-small emblem-left">✧</span>
            <span className="emblem-small emblem-right">✦</span>
            <span className="emblem-small emblem-bottom">✧</span>
         </div>

            <div className="intro-copy">
               <p className="intro-kicker">
                  <span aria-hidden="true">✧</span>
                  A SWEET 17 SURPRISE
                  <span aria-hidden="true">✧</span>
               </p>

               <h1>
                  A Universe
                  <span>Just for You</span>
               </h1>

               <div className="intro-ornament" aria-hidden="true">
                  <i></i> ✦ <i></i>
               </div>

               <p className="intro-description">
                  A journey through memories, little moments,
                  and wishes for the year ahead.
               </p>

               <button className="btn intro-explore" onClick={onExplore}>
                  Explore Your Universe <span aria-hidden="true">✦</span>
               </button>

               <p className="intro-hint">Your journey begins here</p>
            </div>
         </div>

         <svg
            style={{
               position: 'fixed',
               left: 0,
               right: 0,
               bottom: 0,
               width: '100%',
               height: '30vh',
               pointerEvents: 'none',
               zIndex: 0
            }}
            viewBox="0 0 400 120"
            preserveAspectRatio="xMinYMax slice"
            aria-hidden="true"
         >
            <path
               d="M0 120V80Q70 60 140 78T260 96 400 82V120Z"
               fill="#120c36"
            />
         </svg>
      </section>
   );
}

export default Intro;