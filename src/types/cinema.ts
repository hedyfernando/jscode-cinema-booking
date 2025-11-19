export interface Studio {
  id: number;
  name: string;
  total_seats: number;
}

export interface Seat {
  id: number;
  studio_id: number;
  seat_number: string;
  is_available: boolean;
  studio_name: string;
}
