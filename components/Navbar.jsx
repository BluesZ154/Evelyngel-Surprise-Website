function Navbar({ onMusic, onDim }) {
   return (
     <div className="top">
       <span>Sweet 17 ✦</span>
 
       <span>
         <button aria-label="Music" onClick={onMusic}>
           ♫
         </button>
 
       </span>
     </div>
   );
 }
 
 export default Navbar;