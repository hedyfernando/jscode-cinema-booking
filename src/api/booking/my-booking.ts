import type { MyBookingsResponse } from "../../types";

export async function getMyBooking(): Promise<MyBookingsResponse> {
  const res = await fetch("MyBookingsResponse");
  if (!res.ok) throw new Error("Failed to fetch my booking");
  return res.json();
}
