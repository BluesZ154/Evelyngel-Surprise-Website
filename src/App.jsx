import { useState } from 'react';

import StarBackground from '../components/StarBackground';
import Navbar from '../components/Navbar';
import Intro from '../pages/Intro';
import Map from '../pages/Map';
import Chapter from '../pages/Chapter';
import Finale from '../pages/Finale';
import BirthdayIntro from '../pages/BirthdayIntro';
import BirthdayWish from '../pages/BirthdayWish';
import BlowCandles from '../pages/BlowCandles';
import Celebration from '../pages/Celebration';
import AdventureMenu from '../pages/AdventureMenu';
import SecretConstellation from '../pages/SecretConstellation';
import CakeStack from '../pages/CakeStack';
import Thanks from '../pages/Thanks';

import Modal from '../components/Modal';
import MusicPlayer from '../components/MusicPlayer';
import StarMessage from '../components/StarMessage';

import { CH } from '../data/chapter';

const TOTAL_CHAPTERS = 8;

function App() {
   const [page, setPage] = useState('intro');
   const [seen, setSeen] = useState(new Set());
   const [currentChapter, setCurrentChapter] = useState(0);
   const [isMusicOpen, setIsMusicOpen] = useState(false);
   const [isStarOpen, setIsStarOpen] = useState(false);

   const openChapter = (index) => {
      setCurrentChapter(index);

      setSeen((previous) => {
         const updated = new Set(previous);
         updated.add(index);
         return updated;
      });

      setPage('chapter');
   };

   const openFirstChapter = () => {
      const first = Array.from({ length: TOTAL_CHAPTERS }, (_, i) => i)
         .find((i) => !seen.has(i));

      openChapter(first ?? 0);
   };

   const nextChapter = () => {
      if (currentChapter === TOTAL_CHAPTERS - 1) {
         setPage('birthdayIntro');
      } else {
         openChapter(currentChapter + 1);
      }
   };

   return (
      <>
         <StarBackground />

         <Navbar
            onMusic={() => setIsMusicOpen(true)}
            onDim={() => document.body.classList.toggle('dim')}
         />

         <MusicPlayer
            page={page}
            isOpen={isMusicOpen}
            onClose={() => setIsMusicOpen(false)}
         />

         <Modal
            isOpen={isStarOpen}
            onClose={() => setIsStarOpen(false)}
            closeOnOverlay={false}
         >
            <StarMessage
               onClose={() => {
                  setIsStarOpen(false);
                  nextChapter();
               }}
            />
         </Modal>

         <div className="cl"></div>
         <div className="pt a"></div>
         <div className="pt b"></div>

         {page === 'intro' && (
            <Intro onExplore={() => setPage('map')} />
         )}

         {page === 'map' && (
            <Map
               seen={seen}
               onSelect={openChapter}
               onOpen={openFirstChapter}
               onHub={() => {
                  if (seen.size === TOTAL_CHAPTERS) {
                     setPage('birthdayIntro');
                  } else {
                     alert(`${seen.size} / ${TOTAL_CHAPTERS} stars discovered!`);
                  }
               }}
            />
         )}

         {page === 'chapter' && (
            <Chapter
               index={currentChapter}
               chapter={CH[currentChapter]}
               onBack={() => setPage('map')}
               onNext={nextChapter}
               onClaim={() => setIsStarOpen(true)}
            />
         )}

         {page === 'birthdayIntro' && (
            <BirthdayIntro onContinue={() => setPage('birthdayWish')} />
         )}

         {page === 'birthdayWish' && (
            <BirthdayWish onContinue={() => setPage('blowCandles')} />
         )}

         {page === 'blowCandles' && (
            <BlowCandles onContinue={() => setPage('celebration')} />
         )}

         {page === 'celebration' && (
            <Celebration
               onSkip={() => setPage('finale')}
               onContinue={() => setPage('adventure')}
            />
         )}

         {page === 'adventure' && (
            <AdventureMenu
               onSecret={() => setPage('secret')}
               onCake={() => setPage('cake')}
               onFinish={() => setPage('finale')}
            />
         )}

         {page === 'secret' && (
            <SecretConstellation
               onBack={() => setPage('adventure')}
            />
         )}

         {page === 'cake' && (
            <CakeStack
               onBack={() => setPage('adventure')}
            />
         )}

         {page === 'finale' && (
            <Finale
               name="Evelyngel Wisly"
               onAgain={() => setPage('thanks')}
            />
         )}

         {page === 'thanks' && (
            <Thanks onReturn={() => setPage('map')} />
         )}
      </>
   );
}

export default App;