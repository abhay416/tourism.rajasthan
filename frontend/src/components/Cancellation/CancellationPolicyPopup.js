import React from "react";
import './cancel.css';
export default function CancellationPolicyPopup({ onClose }) {
  return (
    <div className="cancel fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 text-lg font-bold"
        >
          &times;
        </button>
        <h2 className="text-lg font-bold mb-4">Cancellation policy</h2>
        <p className="text-sm mb-2">
          For a full refund, you must cancel at least 24 hours before the experience’s start time.
        </p>
        <p className="text-sm mb-2">
          If you cancel less than 24 hours before the experience’s start time, the amount you paid will not be refunded.
        </p>
        <p className="text-sm mb-2">
          Any changes made less than 24 hours before the experience’s start time will not be accepted.
        </p>
        <p className="text-sm">
          Cut-off times are based on the experience’s local time.
        </p>
      </div>
    </div>
  );
}
