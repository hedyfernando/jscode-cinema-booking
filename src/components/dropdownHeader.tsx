import { useState, useEffect } from "react";
import AccountIcon from "../assets/image/svg/account-icon.svg";
import LogOutIcon from "../assets/image/svg/log-out.svg";
import FotoProfile from "../assets/image/jpg/foto-profile.jpg";
import AdminOffline from "../assets/image/png/admin-offline-logo.png";

interface User {
  name: string;
  email: string;
  avatar?: string;
}

export default function DropdownAccount() {
  const [open, setOpen] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user") || null;
    const typeBook = localStorage.getItem("type") || "";

    if (
      window.location.pathname == "/login" ||
      window.location.pathname == "/register"
    ) {
      setUser(null);
      return;
    }

    if (savedUser) {
      const parsedUser: User = JSON.parse(savedUser);
      setUser({
        ...parsedUser,
        name: parsedUser.email.split("@")[0] || "No Name",
        avatar: typeBook == "Offline" ? AdminOffline.src : FotoProfile.src,
      });
    } else {
      setUser(null);
    }
  }, []);

  const handleLogout = (): void => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("type");
    setUser(null);
    setOpen(false);
    window.location.href = "/login";
  };

  const handleLogin = () => {
    setOpen(false);
    window.location.href = "/login";
  };

  const handleRegister = () => {
    setOpen(false);
    window.location.href = "/register";
  };

  const handleValidate = () => {
    setOpen(false);
    window.location.href = "/validate";
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center focus:outline-none"
      >
        <img
          src={user ? user.avatar : AccountIcon.src}
          alt="account-icon"
          className={`${user?.name === "admin" ? "w-16 h-16" : "w-12 h-12"} ${
            user ? "rounded-full object-cover" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-12 w-60 bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200 animate-fadeIn z-50">
          {user ? (
            <div>
              <div className="flex items-center gap-3 p-4 border-b border-gray-200 bg-gray-50">
                <img
                  src={user.avatar}
                  alt="user"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-black">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
              </div>

              <div className="flex flex-col py-2">
                <button
                  onClick={handleValidate}
                  className="px-4 py-2 hover:bg-gray-100 text-gray-800 text-left"
                >
                  Ticket Scanner
                </button>
              </div>

              <div className="flex flex-col py-2">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 hover:bg-red-100 text-gray-800 transition"
                >
                  <img src={LogOutIcon.src} className="w-5 h-5" />
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col py-2">
              <button
                onClick={handleLogin}
                className="px-4 py-2 hover:bg-gray-100 text-gray-800 text-left"
              >
                Login
              </button>

              <button
                onClick={handleRegister}
                className="px-4 py-2 hover:bg-gray-100 text-gray-800 text-left"
              >
                Register
              </button>

              <button
                onClick={handleValidate}
                className="px-4 py-2 hover:bg-gray-100 text-gray-800 text-left"
              >
                Ticket Scanner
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
