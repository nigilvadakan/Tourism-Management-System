import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import axios from 'axios';

const DummyPaymentGateway = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user')); // ✅ Get logged-in user

  const { serviceName = 'Car Wash', price = 0 } = location.state || {};
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [contact, setContact] = useState('');
  const [paymentDetails, setPaymentDetails] = useState('');
  const [showDialog, setShowDialog] = useState(false);

  const handlePayNow = async () => {
    if (!user || !user._id) {
      alert("You must be logged in to make a payment.");
      return;
    }

    try {
      await axios.post("http://localhost:3000/api/bookings", {
        userId: user._id,
        serviceName,
        amount: price,
        paymentMethod,
        contact,
      });

      setShowDialog(true);

      setTimeout(() => {
        setShowDialog(false);
        navigate('/confirmation', {
          state: {
            serviceName,
            price,
            paymentMethod,
            contact,
            email: user.email,
            userId: user._id,
          },
        });
      }, 3000);
    } catch (error) {
      console.error("Error saving booking:", error);
      alert("Something went wrong while saving your booking.");
    }
  };

  const renderBackButton = () => (
    <button
      onClick={() => (step === 1 ? navigate(-1) : setStep(step - 1))}
      className="absolute top-4 left-4 text-white hover:text-yellow-400 transition-colors duration-200"
      aria-label="Go back"
    >
      <ArrowLeft size={28} />
    </button>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-gray-800 text-white p-4 relative font-sans">
      {renderBackButton()}

      {showDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-white text-black rounded-xl p-6 max-w-sm w-full text-center shadow-xl">
            <h2 className="text-2xl font-bold mb-2 text-green-600">Payment Successful!</h2>
            <p className="text-sm text-gray-700 mb-4">₹{price} paid for <strong>{serviceName}</strong> via <strong>{paymentMethod}</strong>.</p>
            <div className="loader mb-2 animate-spin rounded-full h-6 w-6 border-b-2 border-green-500 mx-auto"></div>
            <p className="text-xs text-gray-500">Redirecting to confirmation...</p>
          </div>
        </div>
      )}

      <div className="bg-white text-black rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.6)] w-full max-w-md p-8 border border-gray-300 animate-fade-in relative">
        <h2 className="text-center text-2xl font-bold mb-2 text-black tracking-wide drop-shadow-md">EXPLORY</h2>
        <p className="text-center text-gray-600 mb-4 italic">{serviceName}</p>

        {step === 1 && (
          <>
            <h3 className="text-center text-3xl font-bold text-gray-900 mb-6">₹{price}</h3>

            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <input
              type="tel"
              placeholder="+91 9000000009"
              className="w-full border-2 border-gray-300 focus:border-yellow-400 outline-none px-4 py-2 rounded-lg mb-6 transition-all"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
            />

            <button
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-xl shadow-lg transition-all"
              onClick={() => setStep(2)}
              disabled={!contact}
            >
              Proceed to Pay
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <h3 className="text-lg font-medium mb-4 text-center text-black">Choose Payment Method</h3>
            {['Card', 'UPI', 'Netbanking'].map((method) => (
              <button
                key={method}
                onClick={() => {
                  setPaymentMethod(method);
                  setStep(3);
                }}
                className="w-full border-2 border-gray-300 px-4 py-2 rounded-xl mb-3 hover:bg-gray-100 text-black transition-all"
              >
                {method}
              </button>
            ))}
          </>
        )}

        {step === 3 && (
          <>
            <h3 className="text-lg font-semibold mb-4 text-center text-black">Enter {paymentMethod} Details</h3>

            {paymentMethod === 'Card' && (
              <input
                type="text"
                placeholder="Enter Card Number"
                className="w-full border-2 border-gray-300 px-4 py-2 rounded-xl mb-4 focus:border-yellow-400 outline-none"
                value={paymentDetails}
                onChange={(e) => setPaymentDetails(e.target.value)}
              />
            )}

            {paymentMethod === 'UPI' && (
              <input
                type="text"
                placeholder="Enter UPI ID (e.g. name@bank)"
                className="w-full border-2 border-gray-300 px-4 py-2 rounded-xl mb-4 focus:border-yellow-400 outline-none"
                value={paymentDetails}
                onChange={(e) => setPaymentDetails(e.target.value)}
              />
            )}

            {paymentMethod === 'Netbanking' && (
              <input
                type="text"
                placeholder="Enter Bank Name"
                className="w-full border-2 border-gray-300 px-4 py-2 rounded-xl mb-4 focus:border-yellow-400 outline-none"
                value={paymentDetails}
                onChange={(e) => setPaymentDetails(e.target.value)}
              />
            )}

            <button
              onClick={handlePayNow}
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-xl shadow-md transition-all"
              disabled={!paymentDetails}
            >
              Pay Now
            </button>

            <button
              onClick={() => setStep(2)}
              className="w-full mt-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 rounded-xl transition-all"
            >
              Back
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default DummyPaymentGateway;



