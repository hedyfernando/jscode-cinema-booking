import React, { useEffect, useState } from "react";
import type { Studio } from "../types";
import { getStudios } from "../api/cinema/cinema";

export default function Studios() {
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStudios = async () => {
      try {
        const data = await getStudios();
        setStudios(data);
      } catch (error) {
        console.log("Failed to fetch studios:", error);
      } finally {
        setLoading(false);
      }
    };

    loadStudios();
  }, []);

  if (loading) {
    return (
      <div className="w-screen flex justify-center items-center min-h-screen">
        <div className="border-4 border-black border-t-transparent rounded-full w-12 h-12 animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      {studios.map((studio) => (
        <a
          key={studio.id}
          href={`/selectseat/${studio.id}`}
          className="block bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition"
        >
          <div className="p-4">
            <h2 className="text-lg font-semibold">{studio.name}</h2>
            <p className="text-gray-500 text-sm">
              Total Seats: {studio.total_seats}
            </p>
          </div>
        </a>
      ))}
    </>
  );
}
