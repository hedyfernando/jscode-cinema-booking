import type { MyBookingsResponse } from "../../types";

const apiUrl = import.meta.env.PUBLIC_API_URL;

export async function getMyBooking(): Promise<MyBookingsResponse> {
  const res = await fetch(`${apiUrl}/booking/my-bookings`);
  if (!res.ok) throw new Error("Failed to fetch my booking");
  return res.json();
}
