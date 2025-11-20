import React, { useEffect, useState } from "react";
import QRCode from "qrcode";

interface QRCodeProps {
  text: string;
  onClose: () => void;
}

const QRCodeComponent: React.FC<QRCodeProps> = ({ text, onClose }) => {
  const [qrCode, setQrCode] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const generateQRCode = async () => {
      if (!text) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const dataUrl = await QRCode.toDataURL(text);
        setQrCode(dataUrl);
      } catch (err) {
        console.error("QR Code generation failed:", err);
      } finally {
        setLoading(false);
      }
    };

    generateQRCode();
  }, [text]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg relative w-80 flex flex-col items-center">
        <button
          onClick={onClose}
          className="absolute top-2 right-4 text-gray-600 hover:text-gray-900"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold mb-4">QR Code Booking</h2>

        {loading ? (
          <div className="flex items-center justify-center w-48 h-48">
            <div className="border-4 border-black border-t-transparent rounded-full w-12 h-12 animate-spin"></div>
          </div>
        ) : qrCode ? (
          <img src={qrCode} alt="QR Code" className="w-48 h-48" />
        ) : (
          <p className="text-gray-500 text-center">
            QR Code Failed to Generate
          </p>
        )}
        {qrCode && (
          <p className="mt-4 text-center text-gray-600">
            Show this QR Code when entering the studio
          </p>
        )}
      </div>
    </div>
  );
};

export default QRCodeComponent;
