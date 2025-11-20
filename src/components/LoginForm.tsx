import { useState, useEffect } from "react";
import { loginUser } from "../api/auth/login";
import Swal from "sweetalert2";

export default function LoginForm() {
  const [bookingType, setBookingType] = useState<"Online" | "Offline">(
    "Online"
  );
  useEffect(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("type");
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement)
      .value;

    try {
      if (bookingType == "Offline") {
        localStorage.setItem(
          "user",
          JSON.stringify({
            name: "Admin",
            email: "admin@lebah.com",
            role: "admin",
          })
        );
        localStorage.setItem("type", bookingType);
        setTimeout(() => (window.location.href = "/"), 1000);
        return;
      }
      const result = await loginUser({ email, password });
      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));

      setTimeout(() => (window.location.href = "/"), 1000);
    } catch (err: any) {
      Swal.fire({
        icon: "error",
        title: `${err.message || "Login Failed"}`,
        showConfirmButton: true,
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 w-full max-w-md p-6 bg-white rounded-xl shadow-md"
    >
      <h2 className="text-2xl font-bold text-center mb-4 text-blackustomre">
        Login
      </h2>

      <input
        type="email"
        name="email"
        placeholder="Email"
        className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-primary"
        required={bookingType === "Online"}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-primary"
        required={bookingType === "Online"}
      />

      <button
        type="submit"
        className="bg-primary text-white font-semibold py-3 rounded hover:bg-primarydark transition"
      >
        Login
      </button>

      <div className="flex  flex-row gap-2 mt-4">
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={bookingType === "Offline"}
            onChange={(e) =>
              setBookingType(e.target.checked ? "Offline" : "Online")
            }
          />
          <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-primary peer-checked:bg-primary transition"></div>
          <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full peer-checked:translate-x-5 transition"></div>
        </label>
        <span className="text-blackustom font-semibold">{bookingType}</span>
      </div>

      <p className="text-center mt-4 text-gray-600">
        Belum punya akun?{" "}
        <a
          href="/register"
          className="text-blue-500 hover:underline font-semibold"
        >
          Daftar di sini
        </a>
      </p>
    </form>
  );
}
