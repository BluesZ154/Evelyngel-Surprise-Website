import ChapterEffects from '../components/ChapterEffects';

function Astro({ width = 110 }) {
   return (
      <svg className="astro" style={{ width }} viewBox="0 0 100 100">
         <ellipse cx="50" cy="76" rx="24" ry="20" fill="#e9e3f8" />
         <circle cx="50" cy="36" r="24" fill="#f4f0fd" />
         <rect x="33" y="26" width="34" height="22" rx="11" fill="#1b1442" />
         <circle cx="42" cy="34" r="3" fill="#8f7bff88" />
         <rect x="26" y="60" width="10" height="22" rx="5" fill="#d8d0ee" />
         <rect x="64" y="60" width="10" height="22" rx="5" fill="#d8d0ee" />
      </svg>
   );
}

function Polaroid({ rotate = 0, image, index = 0 }) {
   const gradients = [
      'linear-gradient(#2a2160,#c0698a 70%,#f0a070)',
      'linear-gradient(#1d2a5a,#6a5ab0 60%,#e8a0a0)',
      'linear-gradient(#2c1f55,#7d4aa0 55%,#f6b27a)'
   ];

   return (
      <div className="pol" style={{ transform: `rotate(${rotate}deg)` }}>
         <div className="ph" style={{ '--g': gradients[index % 3] }}>
            {image && <img src={image} alt="" />}
         </div>
      </div>
   );
}

function Chapter({ index, chapter, onBack, onNext, onClaim }) {
   const number = String(index + 1).padStart(2, '0');

   const label = (
      <div className="lab chapter-label">
         <span aria-hidden="true">✦</span>
         Chapter {number}
      </div>
   );

   const backButton = (
      <button className="btn back" onClick={onBack} aria-label="Back to map">
         ←
      </button>
   );

   const nextButton = (
      <div className="foot">
         <button className="btn" onClick={onNext}>
            {index === 8 ? 'Finish Journey ✦' : 'Next Chapter →'}
         </button>
      </div>
   );

   let content;
   let centered = false;

   switch (chapter.t) {
      case 'photo':
         content = (
            <div className="row">
               <Polaroid rotate={-6} image={chapter.img} />

               <div>
                  {label}
                  <h2>{chapter.n}</h2>
                  <p>{chapter.s}</p>
                  <div className="sig">{chapter.sig}</div>
               </div>
            </div>
         );
         break;

      case 'list':
         content = (
            <div className="row">
               <div>
                  {label}
                  <h2>{chapter.n}</h2>
                  <p>{chapter.s}</p>
                  <ul>
                     {chapter.it.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
               </div>

               <div className="pw" style={{ flexDirection: 'column' }}>
                  <div className="bub">{chapter.b}</div>
                  <Astro width={130} />
                  <div className="moon" />
               </div>
            </div>
         );
         break;

      case 'cover':
         centered = true;
         content = (
            <div className="cover-content">
               <div className="pill">Chapter {number}</div>

               <h2
                  className="big"
                  style={{ fontSize: 'clamp(35px, 6vw, 60px)', marginBottom: '-20px' }}
               >
                  {chapter.n}
               </h2>

               <p className="cover-subtitle">{chapter.s}</p>

               <div className="cover-body">
                  {chapter.body?.map((text, i) => (
                     <p key={i}>{text}</p>
                  ))}
               </div>

               {chapter.photos?.length > 0 && (
                  <div className="cover-gallery">
                     {chapter.photos.map((photo, i) => (
                        <Polaroid
                           key={i}
                           image={photo.img}
                           rotate={photo.rotate ?? 0}
                           index={i}
                        />
                     ))}
                  </div>
               )}

               <div className="cover-star">★</div>
            </div>
         );
         break;

      case 'quote':
         centered = true;
         content = (
            <div className="quote-chapter">
               <div className="pill">Chapter {number}</div>
               <div className="chapter-kicker">✦ A Thought to Keep ✦</div>

               <h2 className="big chapter-heading">
                  {chapter.n || 'Words Among the Stars'}
               </h2>

               <div className="q chapter-quote">
                  <span aria-hidden="true">❝</span>
                  {chapter.q}

                  <div className="chapter-ornament" aria-hidden="true">
                     ✧ ─ ✦ ─ ✧
                  </div>
               </div>

               <Astro width={90} />
            </div>
         );
         break;

      case 'ach':
         content = (
            <>
               <div className="row">
                  <div>
                     {label}
                     <h2>{chapter.n}</h2>
                     <p>{chapter.s}</p>
                  </div>

                  <div className="pw" style={{ gap: 0 }}>
                     <div style={{ width: '48%', marginTop: 30 }}>
                        <Polaroid rotate={-6} image={chapter.img} index={1} />
                     </div>

                     <div style={{ width: '48%', marginLeft: '-8%' }}>
                        <Polaroid rotate={5} index={2} />

                        <div style={{
                           fontSize: 54,
                           textAlign: 'center',
                           marginTop: -34,
                           position: 'relative'
                        }}>
                           🏆
                        </div>
                     </div>
                  </div>
               </div>

               <div className="foot" style={{
                  left: 'auto',
                  right: '8vw',
                  bottom: 120,
                  font: '400 30px Caveat'
               }}>
                  {chapter.sig}
               </div>
            </>
         );
         break;

      case 'smiles':
         content = (
            <div className="row">
               <div>
                  {label}
                  <h2>{chapter.n}</h2>
                  <p>{chapter.s}</p>
               </div>

               <div className="pw" style={{ gap: 0 }}>
                  <div style={{ width: '46%', transform: 'rotate(-8deg)' }}>
                     <Polaroid />
                  </div>

                  <div style={{
                     width: '46%',
                     margin: '30px 0 0 -6%',
                     transform: 'rotate(6deg)'
                  }}>
                     <Polaroid index={2} />
                  </div>
               </div>
            </div>
         );
         break;

      case 'letter':
         centered = true;
         content = (
            <div className="letter-chapter">
               <div className="pill">Chapter {number}</div>
               <div className="chapter-kicker">✦ A Letter to You ✦</div>

               <h2 className="big chapter-heading">
                  {chapter.n || 'A Letter from Your Present Self'}
               </h2>

               <div className="lt chapter-letter">
                  <div className="letter-greeting mb-4">Hello Epelinjel,</div>

                  <p>
                  If I had to pick one thing to remember about this year, it would be our discord calls. I love how we can start with a game and somehow end up talking about everything else. You even made ordinary school days a little more interesting, and I really happy we found our way back to being close again. I hope seventeen brings you many stories you can’t wait to tell. I would love to hear them.
                  </p>

                  <div className="letter-signature mt-5">
                     – Stephen
                  </div>

                  <div className="seal" aria-hidden="true">★</div>
               </div>
            </div>
         );
         break;

      case 'dreams':
         content = (
            <div className="row">
               <div>
                  {label}
                  <h2>{chapter.n}</h2>
                  <p>{chapter.s}</p>

                  <ul className="o">
                     {chapter.it.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
               </div>

               <div>
                  <div className="arch" />
               </div>
            </div>
         );
         break;

      case 'claim':
         content = (
            <div className="row">
               <div>
                  {label}
                  <h2>{chapter.n}</h2>
                  <p>{chapter.s}</p>
               </div>

               <div className="star">
                  <button className="btn" onClick={onClaim}>
                     Claim Your Star ✦
                  </button>
               </div>
            </div>
         );
         break;

      case 'door':
         content = (
            <div className="row">
               <div>
                  {label}
                  <h2>{chapter.n}</h2>
                  <p>{chapter.s}</p>
               </div>

               <div>
                  <div className="arch door" />
               </div>
            </div>
         );
         break;

      default:
         content = <h2>Chapter not found</h2>;
   }

   return (
      <section
         key={index}
         className={`sc chapter-scene chapter-fx-card ${centered ? 'ctr' : ''} ${index === 7 ? 'chapter-08' : ''}`}
      >
         <ChapterEffects />

         <div className="chapter-sparkles" aria-hidden="true">
            <span>✧</span>
            <span>✦</span>
            <span>✧</span>
         </div>

         {content}
         {backButton}
         {chapter.t !== 'claim' && nextButton}
      </section>
   );
}

export default Chapter;