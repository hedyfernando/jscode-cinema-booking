import type { LoginRequest, LoginRegisterResponse } from "../../types";

export async function loginUser(
  data: LoginRequest
): Promise<LoginRegisterResponse> {
  const res = await fetch(`${import.meta.env.PUBLIC_API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Login failed");
  }

  const result: LoginRegisterResponse = await res.json();
  return result;
}
