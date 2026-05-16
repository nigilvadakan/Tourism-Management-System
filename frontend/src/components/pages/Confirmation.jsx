import React, { useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Download } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';

const Confirmation = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'BookingConfirmation',
  });

  const {
    serviceName = 'N/A',
    price = 'N/A',
    paymentMethod = 'N/A',
    contact = 'N/A',
    email = 'N/A',
  } = state || {};

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-4 py-12">
      <div
        className="bg-white text-black rounded-3xl shadow-2xl w-full max-w-md p-6 relative animate-fade-in"
        ref={componentRef}
      >
        {/* Back to Home */}
        <button
          onClick={() => navigate('/')}
          className="absolute top-4 left-4 text-black hover:text-yellow-500 transition"
          aria-label="Go Back"
        >
          <ArrowLeft size={24} />
        </button>

        {/* Confirmation Icon */}
        <div className="flex justify-center mb-4">
          <CheckCircle2 className="text-green-500" size={48} />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-2">Booking Confirmed!</h2>
        <p className="text-center text-gray-700 mb-4">
          Thank you for booking with <span className="font-semibold text-black">Explory</span>.
        </p>

        {/* Booking Details */}
        <div className="text-sm space-y-2 border-t pt-4 text-gray-800">
          <p><strong>Service:</strong> {serviceName}</p>
          <p><strong>Amount Paid:</strong> ₹{price}</p>
          <p><strong>Payment Method:</strong> {paymentMethod}</p>
          <p><strong>Phone:</strong> {contact}</p>
          <p><strong>Email:</strong> {email}</p>
        </div>

        {/* Download Button */}
        {/* <button */}
          {/* onClick={handlePrint} */}
          {/* className="mt-6 w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-xl transition-all print:hidden flex justify-center items-center gap-2" */}
        {/* > */}
          {/* <Download size={18} /> */}
          {/* Download Confirmation */}
        {/* </button> */}
      </div>
    </div>
  );
};

export default Confirmation;



