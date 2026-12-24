import { useEffect, useRef, useState } from 'react';
import Modal from './Modal';

const TRACKS = [
   {
      title: 'A Sky Full of Stars',
      artist: 'Coldplay',
      src: '/music/A Sky Full of Stars.mp3',
   },
   {
      title: 'Happy Birthday',
      artist: 'Kygo feat. John Legend',
      src: '/music/Happy Birthday.mp3',
   },
   {
      title: 'Lemon Tree',
      artist: "Fool’s Garden",
      src: '/music/Lemon Tree.mp3',
   },
];

const FADE_MS = 1500;

function getTrackForPage(page) {
   if (['blowCandles', 'celebration'].includes(page)) {
      return 1;
   }

   if (['adventure', 'secret', 'cake', 'finale', 'thanks'].includes(page)) {
      return 2;
   }

   return 0;
}

function MusicPlayer({ page, isOpen, onClose }) {
   const audioRefs = useRef([]);
   const activeSlot = useRef(0);
   const trackRef = useRef(getTrackForPage(page));
   const groupRef = useRef(getTrackForPage(page));
   const playingRef = useRef(false);
   const fadeRef = useRef(null);
   const requestRef = useRef(0);

   const [trackIndex, setTrackIndex] = useState(trackRef.current);
   const [isPlaying, setIsPlaying] = useState(false);
   const [error, setError] = useState('');

   const stopFade = () => {
      if (fadeRef.current !== null) {
         cancelAnimationFrame(fadeRef.current);
         fadeRef.current = null;
      }
   };

   const setPlaying = (value) => {
      playingRef.current = value;
      setIsPlaying(value);
   };

   const pause = () => {
      ++requestRef.current;
      stopFade();

      audioRefs.current.forEach((audio) => audio?.pause());
      setPlaying(false);
   };

   const playCurrent = async () => {
      const audio = audioRefs.current[activeSlot.current];
      if (!audio || playingRef.current) return;

      const request = ++requestRef.current;
      stopFade();
      setError('');

      audioRefs.current.forEach((item) => {
         if (item && item !== audio) item.pause();
      });

      audio.volume = 0;
      setPlaying(true);

      try {
         await audio.play();
         if (request !== requestRef.current) return;

         const start = performance.now();

         const tick = (now) => {
            const progress = Math.min((now - start) / FADE_MS, 1);
            audio.volume = progress;

            if (progress < 1) {
               fadeRef.current = requestAnimationFrame(tick);
            } else {
               fadeRef.current = null;
            }
         };

         fadeRef.current = requestAnimationFrame(tick);
      } catch (err) {
         if (request !== requestRef.current) return;

         setPlaying(false);
         setError('Audio gagal diputar. Coba tekan Play lagi.');
         console.error('Audio gagal diputar:', audio.src, err);
      }
   };

   const changeTrack = async (index) => {
      const nextIndex = (index + TRACKS.length) % TRACKS.length;
      if (nextIndex === trackRef.current) return;

      const request = ++requestRef.current;
      stopFade();
      setError('');

      const oldSlot = activeSlot.current;
      const nextSlot = 1 - oldSlot;
      const oldAudio = audioRefs.current[oldSlot];
      const nextAudio = audioRefs.current[nextSlot];

      if (!oldAudio || !nextAudio) return;

      const oldVolume = oldAudio.paused ? 0 : oldAudio.volume;

      nextAudio.pause();
      nextAudio.src = TRACKS[nextIndex].src;
      nextAudio.volume = 0;

      activeSlot.current = nextSlot;
      trackRef.current = nextIndex;
      setTrackIndex(nextIndex);
      setPlaying(true);

      try {
         await nextAudio.play();
         if (request !== requestRef.current) return;

         const start = performance.now();

         const tick = (now) => {
            const progress = Math.min((now - start) / FADE_MS, 1);

            oldAudio.volume = oldVolume * (1 - progress);
            nextAudio.volume = progress;

            if (progress < 1) {
               fadeRef.current = requestAnimationFrame(tick);
            } else {
               oldAudio.pause();
               oldAudio.currentTime = 0;
               fadeRef.current = null;
            }
         };

         fadeRef.current = requestAnimationFrame(tick);
      } catch (err) {
         if (request !== requestRef.current) return;

         oldAudio.pause();
         setPlaying(false);
         setError('Audio gagal diputar. Coba tekan Play lagi.');
         console.error('Audio gagal diputar:', nextAudio.src, err);
      }
   };

   useEffect(() => {
      const group = getTrackForPage(page);

      if (group !== groupRef.current) {
         groupRef.current = group;
         changeTrack(group);
      }
   }, [page]);

   useEffect(() => {
      const audio = audioRefs.current[0];
      audio.src = TRACKS[trackRef.current].src;

      const startOnInteraction = () => {
         if (!playingRef.current) playCurrent();
      };

      document.addEventListener('click', startOnInteraction, {
         once: true,
         capture: true,
      });

      return () => {
         document.removeEventListener('click', startOnInteraction, true);
         ++requestRef.current;
         stopFade();
         audioRefs.current.forEach((item) => item?.pause());
      };
   }, []);

   const togglePlay = () => {
      if (playingRef.current) {
         pause();
      } else {
         playCurrent();
      }
   };

   const track = TRACKS[trackIndex];

   return (
      <>
         {[0, 1].map((slot) => (
            <audio
               key={slot}
               ref={(element) => {
                  audioRefs.current[slot] = element;
               }}
               preload="auto"
               onEnded={() => {
                  if (slot === activeSlot.current) {
                     pause();
                  }
               }}
            />
         ))}

         <Modal isOpen={isOpen} onClose={onClose}>
            <button className="x" onClick={onClose} aria-label="Close">
               ×
            </button>

            <div className={`vin ${isPlaying ? 'go' : ''}`}></div>

            <div style={{ textAlign: 'left' }}>
               <b>{track.title}</b>
               <br />
               <small style={{ color: 'var(--dim)' }}>{track.artist}</small>
            </div>

            <div className="ctl">
               <button
                  onClick={() => changeTrack(trackRef.current - 1)}
                  aria-label="Previous"
               >
                  ⏮
               </button>

               <button onClick={togglePlay} aria-label="Play or pause">
                  {isPlaying ? '⏸' : '▶'}
               </button>

               <button
                  onClick={() => changeTrack(trackRef.current + 1)}
                  aria-label="Next"
               >
                  ⏭
               </button>
            </div>

            {error && <small role="alert">{error}</small>}
         </Modal>
      </>
   );
}

export default MusicPlayer;