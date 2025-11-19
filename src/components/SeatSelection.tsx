// import React, { useState } from "react";

// const staticSeats = Array.from({ length: 20 }, (_, i) => ({
//   id: i + 1,
//   label: `Seat ${i + 1}`,
//   status: "available", // available | booked | taken
// }));

// export default function SeatSelection() {
//   const [seats, setSeats] = useState(staticSeats);
//   const [selected, setSelected] = useState<number[]>([]);

//   const toggleSeat = (id: number) => {
//     const seat = seats.find((s) => s.id === id);
//     if (!seat || seat.status !== "available") return;

//     setSelected((prev) =>
//       prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
//     );
//   };

//   return (
//     <div className="w-full flex flex-col items-center justify-center p-6 bg-[#e9f6f7] min-h-screen">
//       <div className="grid grid-cols-5 gap-4 bg-white p-6 rounded-2xl shadow-md">
//         {seats.map((seat) => {
//           const isSelected = selected.includes(seat.id);

//           const bg =
//             seat.status === "taken"
//               ? "bg-red-400 text-white"
//               : seat.status === "booked"
//               ? "bg-gray-400 text-white"
//               : isSelected
//               ? "bg-blue-500 text-white"
//               : "bg-[#dff2f2] text-[#27a6a4]";

//           return (
//             <button
//               key={seat.id}
//               className={`w-16 h-12 rounded-xl flex items-center justify-center font-medium transition ${bg}`}
//               onClick={() => toggleSeat(seat.id)}
//             >
//               {seat.label}
//             </button>
//           );
//         })}
//       </div>

//       <div className="mt-6 w-full max-w-md bg-white p-6 rounded-2xl shadow-md">
//         <h2 className="text-lg font-semibold mb-2">Kursi Terpilih</h2>
//         {selected.length === 0 ? (
//           <p className="text-gray-500">Belum memilih kursi</p>
//         ) : (
//           <p className="font-medium">
//             {selected.map((id) => `Seat ${id}`).join(", ")}
//           </p>
//         )}

//         <div className="mt-4 flex gap-3">
//           <button
//             className="px-4 py-2 rounded-full border border-gray-300"
//             onClick={() => setSelected([])}
//           >
//             Hapus Pilihan
//           </button>
//           <button
//             className="px-4 py-2 rounded-full bg-gray-700 text-white"
//             disabled={selected.length === 0}
//           >
//             Lanjut
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import QRCodeComponent from "./qrcode";

const staticSeats = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  label: `Seat ${i + 1}`,
  status: "available", // available | booked | taken
}));

export default function SeatSelection() {
  const [seats, setSeats] = useState(staticSeats);
  const [selected, setSelected] = useState<number[]>([]);
  const [showQR, setShowQR] = useState(false);

  const toggleSeat = (id: number) => {
    const seat = seats.find((s) => s.id === id);
    if (!seat || seat.status !== "available") return;

    setSelected((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  // Dummy QR Code (bisa diganti dari API)
  const qrCodeBase64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...";

  return (
    <div className="w-full flex flex-col items-center justify-center p-6 bg-[#e9f6f7] min-h-screen">
      <div className="grid grid-cols-5 gap-4 bg-white p-6 rounded-2xl shadow-md">
        {seats.map((seat) => {
          const isSelected = selected.includes(seat.id);

          const bg =
            seat.status === "taken"
              ? "bg-red-400 text-white"
              : seat.status === "booked"
              ? "bg-gray-400 text-white"
              : isSelected
              ? "bg-blue-500 text-white"
              : "bg-[#dff2f2] text-[#27a6a4]";

          return (
            <button
              key={seat.id}
              className={`w-16 h-12 rounded-xl flex items-center justify-center font-medium transition ${bg}`}
              onClick={() => toggleSeat(seat.id)}
            >
              {seat.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 w-full max-w-md bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-lg font-semibold mb-2">Kursi Terpilih</h2>
        {selected.length === 0 ? (
          <p className="text-gray-500">Belum memilih kursi</p>
        ) : (
          <p className="font-medium">
            {selected.map((id) => `Seat ${id}`).join(", ")}
          </p>
        )}

        <div className="mt-4 flex gap-3">
          <button
            className="px-4 py-2 rounded-full border border-gray-300"
            onClick={() => setSelected([])}
          >
            Hapus Pilihan
          </button>
          <button
            className="px-4 py-2 rounded-full bg-gray-700 text-white"
            disabled={selected.length === 0}
            onClick={() => setShowQR(true)}
          >
            Lanjut
          </button>
        </div>
      </div>

      {showQR && (
        <QRCodeComponent
          qrCode={qrCodeBase64}
          onClose={() => setShowQR(false)}
        />
      )}
    </div>
  );
}
