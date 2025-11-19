import type {
  OnlinebookRequest,
  OfflinebookRequest,
  OnlinebookResponse,
} from "../../types";

export async function onlineBook(
  data: OnlinebookRequest
): Promise<OnlinebookResponse> {
  const res = await fetch("/api/booking/online", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Online Booking Failed");
  }

  const result: OnlinebookResponse = await res.json();
  return result;
}

export async function offlineBook(
  data: OfflinebookRequest
): Promise<OnlinebookResponse> {
  const res = await fetch("/api/booking/offline", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Offline Booking Failed");
  }

  const result: OnlinebookResponse = await res.json();
  return result;
}
