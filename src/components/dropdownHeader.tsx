import { useState } from "react";
import AccountIcon from "../assets/image/svg/account-icon.svg";
import LogOutIcon from "../assets/image/svg/log-out.svg";
import FotoProfile from "../assets/image/jpg/foto-profile.jpg";
import type { LoginRequest, LoginRegisterResponse } from "../types";

interface User {
  name: string;
  email: string;
  avatar: string;
}

export default function DropdownAccount() {
  const [open, setOpen] = useState<boolean>(false);

  const [user, setUser] = useState<User | null>(null);

  const handleLogout = (): void => {
    setUser(null);
    setOpen(false);
  };

  const handleLogin = (): void => {
    setOpen(false);
    window.location.href = "/login";
  };

  const handleRegister = (): void => {
    setOpen(false);
    window.location.href = "/register";
  };

  return (
    <div className="relative">
      {/* Account button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center focus:outline-none"
      >
        <img
          src={user ? user.avatar : AccountIcon.src}
          alt="account-icon"
          className={`w-10 h-10 ${user ? "rounded-full" : ""}`}
        />
      </button>

      {/* Dropdown menu */}
      {open && (
        <div className="absolute right-0 top-12 w-60 bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200 animate-fadeIn z-50">
          {user ? (
            // Menu untuk user yang sudah login
            <div>
              <div className="flex items-center gap-3 p-4 border-b border-gray-200 bg-gray-50">
                <img
                  src={user.avatar} // pakai avatar dari state
                  alt="user"
                  className="w-10 h-10 rounded-full"
                />
                <div className="flex flex-col">
                  <p className="font-semibold text-gray-800">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
              </div>

              <div className="flex flex-col py-2">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 hover:bg-red-100 text-gray-800 transition"
                >
                  <img src={LogOutIcon.src} alt="logout" className="w-5 h-5" />
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          ) : (
            // Menu untuk user belum login
            <div className="flex flex-col py-2">
              <button
                onClick={handleLogin}
                className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-gray-800 transition"
              >
                <span>Login</span>
              </button>

              <button
                onClick={handleRegister}
                className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-gray-800 transition"
              >
                <span>Register</span>
              </button>
            </div>
          )}
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}
