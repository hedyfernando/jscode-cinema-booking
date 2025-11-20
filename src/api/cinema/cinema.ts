import type { Studio, Seat } from "../../types";

const apiUrl = import.meta.env.PUBLIC_API_URL;

export async function getStudios(): Promise<Studio[]> {
  const res = await fetch(`${apiUrl}/cinema/studios`);

  if (!res.ok) throw new Error("Failed to fetch studios");

  return res.json();
}

export async function getSeats(studioId: number): Promise<Seat[]> {
  const res = await fetch(`${apiUrl}/cinema/studios/${studioId}/seats`);

  if (!res.ok) throw new Error("Failed to fetch seats");

  return res.json();
}
