import { useEffect, useRef, useState } from 'react';
import '../src/BirthdayPages.css';
import ChapterEffects from '../components/ChapterEffects';

function BlowCandles({ onContinue }) {
   const [isBlown, setIsBlown] = useState(false);
   const [isListening, setIsListening] = useState(false);
   const [error, setError] = useState('');
   const audioRef = useRef(null);
   const activeRef = useRef(false);

   const stopMic = () => {
      activeRef.current = false;
      const audio = audioRef.current;
      if (!audio) return;

      cancelAnimationFrame(audio.frame);
      audio.stream.getTracks().forEach(track => track.stop());
      audio.context.close().catch(() => {});
      audioRef.current = null;
   };

   useEffect(() => {
      return () => stopMic();
   }, []);

   const blow = () => {
      stopMic();
      setIsListening(false);
      setError('');
      setIsBlown(true);
   };

   const startMic = async () => {
      if (activeRef.current) return;

      activeRef.current = true;
      setIsListening(true);
      setError('');

      try {
         if (!navigator.mediaDevices?.getUserMedia) {
            throw new Error('Microphone unavailable');
         }

         const stream = await navigator.mediaDevices.getUserMedia({
            audio: true
         });

         if (!activeRef.current) {
            stream.getTracks().forEach(track => track.stop());
            return;
         }

         const context = new AudioContext();
         audioRef.current = { stream, context, frame: 0 };

         const analyser = context.createAnalyser();
         analyser.fftSize = 1024;
         context.createMediaStreamSource(stream).connect(analyser);

         const data = new Float32Array(analyser.fftSize);
         let loudSince = 0;

         const detect = () => {
            if (!activeRef.current || !audioRef.current) return;

            analyser.getFloatTimeDomainData(data);

            const volume = Math.sqrt(
               data.reduce((sum, value) => sum + value * value, 0)
               / data.length
            );

            const now = performance.now();

            if (volume > 0.019) {
               if (!loudSince) loudSince = now;

               if (now - loudSince > 500) {
                  blow();
                  return;
               }
            } else {
               loudSince = 0;
            }

            audioRef.current.frame = requestAnimationFrame(detect);
         };

         detect();
      } catch {
         stopMic();
         setIsListening(false);
         setError('Microphone unavailable. You can blow manually.');
      }
   };

   return (
      <section className="birthday-page candle-page">
         <ChapterEffects />

         <div className="birthday-intro-card candle-card intro-invitation">
            <div className="candle-content">
               <p className="birthday-eyebrow">A BIRTHDAY MOMENT</p>

               <h1 className="mt-8">
                  {isBlown
                     ? <>Your wish is <span>on its way</span></>
                     : <>Blow the <span>Candles</span></>}
               </h1>

               <div className="birthday-divider" aria-hidden="true">
                  ✧ ───── ✧
               </div>

               <p className="birthday-subtitle" aria-live="polite">
                  {isBlown
                     ? 'May it come true. ♡'
                     : 'Make a wish, then blow into your microphone.'}
               </p>

               <div
                  className={`cake-scene ${isBlown ? 'is-blown' : ''} ${isListening ? 'is-listening' : ''}`}
                  role="img"
                  aria-label={isBlown
                     ? 'Cake with an extinguished candle'
                     : 'Cake with a glowing candle'}
               >
                  <div className="cake-candle">
                     <div className="cake-flame" />
                     <div className="cake-smoke" />
                  </div>

                  <div className="cake-top">
                     <span>✦</span>
                     <span>★</span>
                     <span>✦</span>
                  </div>

                  <div className="cake-body">
                     <div className="cake-icing" />
                     <span className="cake-decoration">✧　★　✧</span>
                  </div>

                  <div className="cake-plate" />
               </div>

               {isBlown ? (
                  <button className="birthday-button" onClick={onContinue}>
                     Continue to Celebration ✦
                  </button>
               ) : (
                  <>
                     <button
                        className="birthday-button"
                        onClick={startMic}
                        disabled={isListening}
                     >
                        {isListening ? 'Listening... ♫' : 'Enable Microphone ✦'}
                     </button>

                     {isListening && (
                        <p className="candle-status" role="status">
                           Blow now!
                        </p>
                     )}

                     {error && (
                        <p className="candle-error" role="alert">
                           {error}
                        </p>
                     )}

                     <button className="candle-fallback mb-5" onClick={blow}>
                        Blow manually
                     </button>
                  </>
               )}
            </div>
         </div>
      </section>
   );
}

export default BlowCandles;