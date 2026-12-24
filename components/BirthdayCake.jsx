import { useState } from 'react';

function BirthdayCake({ onBlow }) {
   const [isBlown, setIsBlown] = useState(false);

   const handleBlow = () => {
      setIsBlown(true);
      onBlow();
   };

   return (
      <div className="birthday-cake">
         <div className="candle">
            {!isBlown && <div className="flame">🔥</div>}
         </div>

         <div className="cake">
            🎂
         </div>

         {!isBlown ? (
            <button className="btn" onClick={handleBlow}>
               Blow the Candles ✦
            </button>
         ) : (
            <p>Make your wish come true. ♡</p>
         )}
      </div>
   );
}

export default BirthdayCake;