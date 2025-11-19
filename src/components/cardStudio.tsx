import React from "react";

export interface Studio {
  id: number;
  name: string;
  total_seats: number;
  created_at: string;
}

interface Props {
  studio: Studio;
}

const CardStudio: React.FC<Props> = ({ studio }) => {
  return (
    <a
      // href={`/selectseat/${studio.id}`}
      href={"/selectseatback"}
      className="block hover:shadow-xl transition rounded-lg overflow-hidden"
    >
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <div className="p-4">
          <h2 className="text-lg font-semibold">{studio.name}</h2>
          <p className="text-gray-500 text-sm">
            Total Seats: {studio.total_seats}
          </p>
          <p className="text-gray-400 text-xs">
            Created: {new Date(studio.created_at).toLocaleDateString()}
          </p>
        </div>
      </div>
    </a>
  );
};

export default CardStudio;
