function StarMessage({ onClose }) {
   return (
     <>
       <button className="x" onClick={onClose} aria-label="Close">
         ×
       </button>
 
       <div className="tag" style={{ fontSize: 34 }}>
         ✦
         <br />
         Just like this star, you deserve to shine.
         <br />
         I hope your 17th year be filled with happiness, beautiful memories, and dreams coming true.
         <br />
         just for you… ♡
       </div>
 
       <div style={{ marginTop: 20 }}>
         <button className="btn" onClick={onClose}>
           Close
         </button>
       </div>
     </>
   );
 }
 
 export default StarMessage;