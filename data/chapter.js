import BeginningImage from '../public/images/BeginningImage.png';
import Cupholder from '../public/images/Cupholder.png';
import Ml from '../public/images/Ml.png';
import Dc from '../public/images/Dc.png';
import S17 from '../public/images/S17.png';
import Zoom from '../public/images/Zoom.png';
import Facepaint from '../public/images/Facepaint.png';

export const PH = [
   'linear-gradient(#2a2160,#c0698a 70%,#f0a070)',
   'linear-gradient(#1d2a5a,#6a5ab0 60%,#e8a0a0)',
   'linear-gradient(#2c1f55,#7d4aa0 55%,#f6b27a)'
 ];
 
 export const CH = [
   {
     t: 'photo',
     n: 'The Beginning',
     s: 'A new chapter begins… and it’s been 17 years since you first lit up this world.',
     sig: 'Happy Sweet 17 Evelyngel Wisly ♡',
     img: BeginningImage
   },
   {
     t: 'list',
     n: 'Your Little Habits',
     s: 'The little things you do, that make you, you.',
     it: ['Hopping on DC almost every night.', 'Accidentally falling asleep more often than you admit.', 'Loving Matcha really much', 'Getting excited over the little things'],
     b: 'You’re so you ♡'
   },
   {
      t: 'cover',
      n: 'Things That Make You Special',
      s: '',
    
      body: [
        "You have always believed in me, supported me, and encouraged me, even when I doubted myself. You make me feel valued, appreciated, and important in ways you might not even realize."
      ],
    
      photos: [
        {
          img: Facepaint,
          rotate: -8
        },
        {
          img: Cupholder,
          rotate: 5
        },
        {
          img: Zoom,
          rotate: -3
        }
      ]
    },
   {
     t: 'photo',
     n: 'Moments We Remember',
     s: 'Kenangan kecil yang tidak akan hilang.',
     sig: 'Always ♡',
     img: S17
   },
   {
     t: 'letter',
     n: 'A Letter From Stephen to You'
   },
   {
     t: 'dreams',
     n: 'Dreams You Haven’t Reached Yet',
     s: 'Big dreams, bigger plans…',
     it: [
       'Graduate with memories and happiness',
       'Have a successful career',
       'Being a chef',
       'Travelling to place that you want to visit'
     ]
   },
   {
     t: 'quote',
     q: 'Hard work pays off'
   },
   {
      t: 'cover',
      n: "Things I'm Grateful For",
      s: '',
    
      body: [
        "I'm grateful that I can share my thoughts with you, tell you things that not many people know, and ask for your opinions without ever feeling judged. Moreover, i have someone to play games with me."
      ],
    
      photos: [
        {
          img: Dc,
          rotate: -8
        },
        {
          img: Ml,
          rotate: 5
        },
      ]
    },
   {
     t: 'cover',
     n: 'Wishes for You',
     s: 'Tiga harapan untuk usia tujuh belas.'
   },
 ];   