import type { RegisterRequest, LoginRegisterResponse } from "../../types";

export async function registerUser(
  data: RegisterRequest
): Promise<LoginRegisterResponse> {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Register failed");
  }

  const result: LoginRegisterResponse = await res.json();
  return result;
}
