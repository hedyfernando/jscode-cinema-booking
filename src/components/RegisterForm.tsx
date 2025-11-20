import { useState, useEffect } from "react";
import { registerUser } from "../api/auth/register";
import Swal from "sweetalert2";

export default function RegisterForm() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("type");
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement)
      .value;

    setError("");
    setSuccess("");

    try {
      const result = await registerUser({ name, email, password });

      localStorage.setItem("token", result.token);

      setSuccess(`Registrasi berhasil! Selamat datang, ${result.user.name}`);

      setTimeout(() => (window.location.href = "/login"), 1000);
    } catch (err: any) {
      setError(err.message);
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
      <h2 className="text-2xl font-bold text-center mb-4 text-blackustom">
        Register
      </h2>

      <input
        type="text"
        name="name"
        placeholder="Nama Lengkap"
        className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
        required
      />

      <button
        type="submit"
        className="bg-green-500 text-white font-semibold py-3 rounded hover:bg-green-600 transition"
      >
        Register
      </button>

      {success && <p className="text-green-500 text-center">{success}</p>}

      <p className="text-center mt-4 text-gray-600">
        Sudah punya akun?{" "}
        <a
          href="/login"
          className="text-blue-500 hover:underline font-semibold"
        >
          Login
        </a>
      </p>
    </form>
  );
}
