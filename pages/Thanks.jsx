function Thanks({ onReturn }) {
   return (
     <section className="sc">
       <div className="ctr row" style={{ flexDirection: 'column' }}>
         <div className="tag">
           Thank you for being a part
           <br />
           of my little universe. ♡
         </div>
 
         <button className="btn" onClick={onReturn}>
           Return to Map
         </button>
       </div>
 
       <div className="hor"></div>
     </section>
   );
 }
 
 export default Thanks;