// import React from "react";
// import LedgerTable from "./LedgerTable";

// const LedgerModal = ({ isOpen, onClose }) => {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-opacity-50 z-50 flex justify-center items-center backdrop-blur-md">
//       <div className="bg-white w-full max-w-6xl p-6 rounded shadow-lg relative max-h-[90vh] overflow-y-auto">
//         <button
//           className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl"
//           onClick={onClose}
//         >
//           &times;
//         </button>
//         <LedgerTable />
//       </div>
//     </div>
//   );
// };

// export default LedgerModal;

import React from "react";
import LedgerTable from "./LedgerTable";

const LedgerModal = ({ isOpen, onClose, invoiceData }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-opacity-50 z-50 flex justify-center items-center backdrop-blur-md">
      <div className="bg-white w-full max-w-6xl p-6 rounded shadow-lg relative max-h-[90vh] overflow-y-auto">
        <button
          className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl"
          onClick={onClose}
        >
          &times;
        </button>

       
        <LedgerTable
          isOpen={isOpen}
          onClose={onClose}
          invoiceData={invoiceData}
        />
      </div>
    </div>
  );
};

export default LedgerModal;
