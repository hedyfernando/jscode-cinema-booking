import type {
  OnlinebookRequest,
  OfflinebookRequest,
  OnlinebookResponse,
} from "../../types";

const apiUrl = import.meta.env.PUBLIC_API_URL;

export async function onlineBook(
  data: OnlinebookRequest
): Promise<OnlinebookResponse> {
  const token = localStorage.getItem("token");
  const res = await fetch(`${apiUrl}/booking/online`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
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
  const token = localStorage.getItem("token");
  const res = await fetch(`${apiUrl}/booking/offline`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Offline Booking Failed");
  }

  const result: OnlinebookResponse = await res.json();
  return result;
}
