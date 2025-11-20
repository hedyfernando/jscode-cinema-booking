import type { LoginRequest, LoginRegisterResponse } from "../../types";

const apiUrl = import.meta.env.PUBLIC_API_URL;

export async function loginUser(
  data: LoginRequest
): Promise<LoginRegisterResponse> {
  const res = await fetch(`${apiUrl}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    let message = "Login failed";
    try {
      const err = await res.json();
      message = err.message || message;
    } catch {}
    throw new Error(message);
  }

  return await res.json();
}
