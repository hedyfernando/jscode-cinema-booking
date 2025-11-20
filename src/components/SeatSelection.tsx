import React, { useEffect, useState } from "react";
import QRCodeComponent from "./qrcode";
import { getSeats } from "../api/cinema/cinema";
import { onlineBook, offlineBook } from "../api/booking/booking";
import type { Seat, OnlinebookResponse } from "../types";
import Swal from "sweetalert2";

interface Props {
  studioId: number;
}

export default function SeatSelection({ studioId }: Props) {
  const [seats, setSeats] = useState<Seat[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [showQR, setShowQR] = useState(false);
  const [qrCodeBase64, setQrCodeBase64] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [typeBook, setTypeBook] = useState<"Online" | "Offline">("Online");

  useEffect(() => {
    const loadSeats = async () => {
      try {
        const data = await getSeats(studioId);
        setSeats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadSeats();

    const storedType = localStorage.getItem("type") as
      | "Online"
      | "Offline"
      | null;
    if (storedType) setTypeBook(storedType);
  }, [studioId]);

  const toggleSeat = (id: number) => {
    const seat = seats.find((s) => s.id === id);
    if (!seat || seat.is_available !== true) return;
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  const handleBook = async () => {
    if (selected.length === 0) {
      Swal.fire({
        icon: "error",
        title: "Choose your seat.",
        showConfirmButton: true,
      });
      return;
    }

    if (typeBook === "Offline") {
      if (!customerName || !customerEmail) {
        Swal.fire({
          icon: "error",
          title: "Fill customer info for offline booking.",
          showConfirmButton: true,
        });
        return;
      }

      try {
        const result: OnlinebookResponse = await offlineBook({
          studioId,
          seatIds: selected,
          customerName,
          customerEmail,
        });
        setQrCodeBase64(result.qrCode);
        setShowQR(true);
        const data = await getSeats(studioId);
        setSeats(data);
        setSelected([]);
        setCustomerName("");
        setCustomerEmail("");
      } catch (err: any) {
        Swal.fire({
          icon: "error",
          title: `${err.message || "Book Failed"}`,
          showConfirmButton: true,
        });
      }
    } else {
      try {
        const result: OnlinebookResponse = await onlineBook({
          studioId,
          seatIds: selected,
        });
        setQrCodeBase64(result.qrCode);
        setShowQR(true);
        const data = await getSeats(studioId);
        setSeats(data);
        setSelected([]);
      } catch (err: any) {
        Swal.fire({
          icon: "error",
          title: `${err.message || "Book Failed"}`,
          showConfirmButton: true,
        });
      }
    }
  };

  if (loading) {
    return (
      <div className="w-full flex justify-center items-center min-h-screen">
        <div className="border-4 border-black border-t-transparent rounded-full w-12 h-12 animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center justify-center p-6 bg-background min-h-screen">
      <div className="grid grid-cols-5 gap-4 bg-white p-6 rounded-2xl shadow-md">
        {seats.map((seat) => {
          const isSelected = selected.includes(seat.id);
          const bg = isSelected
            ? "bg-primary text-white"
            : seat.is_available === false
            ? "bg-secondary text-white"
            : "bg-gray-400 text-white";
          return (
            <button
              key={seat.id}
              className={`w-16 h-12 rounded-xl flex items-center justify-center font-medium transition ${bg}`}
              onClick={() => toggleSeat(seat.id)}
            >
              {seat.seat_number}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex gap-4">
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-primary block rounded-sm"></span>
          <p className="text-sm">Selected</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-secondary block rounded-sm"></span>
          <p className="text-sm">Booked</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 bg-gray-400 block rounded-sm"></span>
          <p className="text-sm">Available</p>
        </div>
      </div>

      {typeBook === "Offline" && (
        <div className="mt-4 w-full max-w-md bg-white p-6 rounded-2xl shadow-md">
          <input
            type="text"
            placeholder="Customer Name"
            className="border p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-primary mb-2"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Customer Email"
            className="border p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-primary"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
          />
        </div>
      )}

      <div className="mt-4 w-full max-w-md bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-lg font-semibold mb-2">Elected Seat</h2>
        {selected.length === 0 ? (
          <p className="text-gray-500">Haven't chosen a seat yet</p>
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
            Deselect Seat
          </button>
          <button
            className="px-4 py-2 rounded-full bg-gray-700 text-white"
            disabled={selected.length === 0}
            onClick={handleBook}
          >
            Next
          </button>
        </div>
      </div>

      {showQR && qrCodeBase64 && (
        <QRCodeComponent text={qrCodeBase64} onClose={() => setShowQR(false)} />
      )}
    </div>
  );
}
