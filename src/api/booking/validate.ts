import type { validateRequest } from "../../types";

export async function validateTicket(data: validateRequest): Promise<void> {
  const res = await fetch("/api/tickets/validate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (res.status === 404) {
    throw new Error("Invalid or used ticket");
  }

  if (!res.ok) {
    throw new Error("Ticket validation failed");
  }
}
