
// import { useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// const BillPrint = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

  
//   const bill = location.state;

//   useEffect(() => {
//     if (!bill) {
//       navigate("/admin/billing"); // fallback
//     }
//   }, [bill, navigate]);

//   if (!bill) return null;

//   return (
//     <div className="min-h-screen bg-white flex items-center justify-center p-6">

//       <div className="w-[400px] border rounded-2xl p-6 shadow-lg">

//         <h1 className="text-2xl font-bold text-center mb-4">
//           Restaurant Bill
//         </h1>

//         <div className="space-y-2 text-sm">

//           <p><b>Bill ID:</b> {bill.id}</p>
//           <p><b>Table:</b> {bill.table}</p>
//           <p><b>Payment:</b> {bill.payment}</p>
//           <p><b>Status:</b> {bill.status}</p>
//           <p><b>Time:</b> {bill.time}</p>

//           <hr className="my-3" />

//           <p className="text-xl font-bold">
//             Total: ₹{bill.total}
//           </p>

//         </div>

//         {/* Print Button */}
//         <button
//           onClick={() => window.print()}
//           className="mt-6 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800"
//         >
//           Print Bill
//         </button>

//       </div>
//     </div>
//   );
// };

// export default BillPrint;
import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const BillPrint = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const bill = state;

  useEffect(() => {
    if (!bill) {
      navigate("/admin/billing");
    }
  }, [bill, navigate]);

  if (!bill) return null;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">

      {/* Receipt */}
      <div className="w-[380px] bg-white shadow-xl rounded-2xl p-6 border">

        {/* Header */}
        <div className="text-center border-b pb-4">
          <h1 className="text-xl font-bold">TastyBite Restaurant</h1>
          <p className="text-xs text-gray-500">
            Thank you for dining with us 🍽️
          </p>
        </div>

        {/* Bill Info */}
        <div className="mt-4 text-sm space-y-2">

          <div className="flex justify-between">
            <span className="text-gray-500">Bill ID</span>
            <span className="font-semibold">{bill.id}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Table No</span>
            <span className="font-semibold">{bill.table}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Payment</span>
            <span className="font-semibold">{bill.payment}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Status</span>
            <span
              className={`font-semibold ${
                bill.status === "Paid"
                  ? "text-green-600"
                  : "text-yellow-600"
              }`}
            >
              {bill.status}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Time</span>
            <span className="font-semibold">{bill.time}</span>
          </div>
        </div>

        {/* Dotted Line */}
        <div className="border-t border-dashed my-4"></div>

        {/* Total */}
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold">Total</span>
          <span className="text-xl font-bold text-black">
            ₹{bill.total}
          </span>
        </div>

        {/* Footer */}
        <div className="text-center mt-5 text-xs text-gray-500">
          <p>Visit Again ❤️</p>
          <p>Powered by Restaurant POS</p>
        </div>

        {/* Buttons */}
        <div className="mt-5 flex gap-2">

          <button
            onClick={() => window.print()}
            className="w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800"
          >
            Print Bill
          </button>

          <button
            onClick={() => navigate("/admin/billing")}
            className="w-full border py-2 rounded-xl"
          >
            Back
          </button>

        </div>
      </div>
    </div>
  );
};

export default BillPrint;