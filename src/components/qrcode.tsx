import React from "react";

interface QRCodeProps {
  qrCode: string; // base64 atau teks untuk QR Code
  onClose: () => void;
}

const QRCodeComponent: React.FC<QRCodeProps> = ({ qrCode, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg relative w-80 flex flex-col items-center">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-600 hover:text-gray-900"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold mb-4">QR Code Booking</h2>

        <img src={qrCode} alt="QR Code" className="w-48 h-48" />

        <p className="mt-4 text-center text-gray-600">
          Tunjukkan QR Code ini saat masuk studio
        </p>
      </div>
    </div>
  );
};

export default QRCodeComponent;
