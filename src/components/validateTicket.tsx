import React, { useState } from "react";
import type { validateRequest } from "../types";
import { validateTicket } from "../api/booking/validate";
import Swal from "sweetalert2";

const TicketValidator: React.FC = () => {
  const [ticketCode, setTicketCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleValidate = async () => {
    if (!ticketCode) {
      Swal.fire({
        icon: "error",
        title: "Please enter a ticket code",
        showConfirmButton: true,
      });
      return;
    }

    setLoading(true);

    const data: validateRequest = { bookingCode: ticketCode };

    try {
      await validateTicket(data);
      Swal.fire({
        icon: "success",
        title: "Ticket valid!",
        showConfirmButton: true,
      });
    } catch (err: any) {
      if (err instanceof Error) {
        Swal.fire({
          icon: "error",
          title: `${err.message.split(".")[1] ?? err.message}`,
          showConfirmButton: true,
        });
      } else {
        Swal.fire({
          icon: "error",
          title: `${err}`,
          showConfirmButton: true,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full max-w-md p-6 bg-white rounded-xl shadow-md">
      <input
        type="text"
        value={ticketCode}
        onChange={(e) => setTicketCode(e.target.value)}
        placeholder="Enter ticket code"
        className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-primary"
      />
      <button
        onClick={handleValidate}
        className="bg-primary text-white px-4 py-2 rounded hover:bg-primarydark"
        disabled={loading}
      >
        {loading ? "Validating..." : "Validate Ticket"}
      </button>
    </div>
  );
};

export default TicketValidator;
