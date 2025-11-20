import type { RegisterRequest, LoginRegisterResponse } from "../../types";

const apiUrl = import.meta.env.PUBLIC_API_URL;

export async function registerUser(
  data: RegisterRequest
): Promise<LoginRegisterResponse> {
  const res = await fetch(`${apiUrl}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    let message = "Register failed";
    try {
      const err = await res.json();
      message = err.message || message;
    } catch {}
    throw new Error(message);
  }

  return await res.json();
}
