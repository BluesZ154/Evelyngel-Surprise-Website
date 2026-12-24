import { useState } from 'react';
import '../src/BirthdayPages.css';
import ChapterEffects from '../components/ChapterEffects';

function BirthdayWish({ onContinue }) {
   const [wish, setWish] = useState('');
   const [sending, setSending] = useState(false);
   const [error, setError] = useState('');

   const sendWish = async (event) => {
      event.preventDefault();
      if (!wish.trim() || sending) return;

      setSending(true);
      setError('');

      try {
         const response = await fetch('https://formspree.io/f/mgaynzyo', {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json',
               Accept: 'application/json'
            },
            body: JSON.stringify({
               subject: 'Birthday Wish',
               wish: wish.trim()
            })
         });

         if (!response.ok) throw new Error('Send failed');

         onContinue();
      } catch {
         setError('Your wish could not be sent. Please try again.');
      } finally {
         setSending(false);
      }
   };

   return (
      <section className="birthday-page birthday-intro-page wish-page">
         <ChapterEffects />

         <div className="birthday-intro-card intro-invitation wish-card">
            <div className="birthday-stars" aria-hidden="true">✦</div>

            <form
               className="birthday-intro-content wish-content"
               onSubmit={sendWish}
            >
               <p className="birthday-eyebrow">A MOMENT FOR YOU</p>
               <h1>Make a <span>Wish</span></h1>

               <div className="birthday-divider" aria-hidden="true">
                  ✧ ───── ✧
               </div>

               <p className="birthday-subtitle">
                  Think of something you hope will come true.
               </p>

               <textarea
                  className="wish-input"
                  value={wish}
                  onChange={(event) => setWish(event.target.value)}
                  placeholder="Write your wish here..."
                  aria-label="Your wish"
                  aria-describedby={error ? 'wish-error' : undefined}
                  maxLength={2000}
                  disabled={sending}
                  required
               />

               {error && (
                  <p id="wish-error" className="wish-error" role="alert">
                     {error}
                  </p>
               )}

               <button
                  type="submit"
                  className="birthday-button mt-6"
                  disabled={!wish.trim() || sending}
               >
                  {sending ? 'Sending...' : 'Continue ✦'}
               </button>
            </form>
         </div>
      </section>
   );
}

export default BirthdayWish;