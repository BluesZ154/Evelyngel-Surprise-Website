function Modal({
   isOpen,
   onClose,
   children,
   closeOnOverlay = true
 }) {
   if (!isOpen) return null;
 
   return (
     <div
       className="modal on"
       onClick={closeOnOverlay ? onClose : undefined}
     >
       <div
         className="mb"
         onClick={(event) => event.stopPropagation()}
       >
         {children}
       </div>
     </div>
   );
 }
 
 export default Modal;