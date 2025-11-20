import type { validateRequest } from "../../types";

const apiUrl = import.meta.env.PUBLIC_API_URL;

export async function validateTicket(data: validateRequest): Promise<void> {
  const res = await fetch(`${apiUrl}/booking/validate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (res.status === 404) {
    throw new Error("Invalid or already used ticket");
  }

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || "Ticket validation failed");
  }
}
