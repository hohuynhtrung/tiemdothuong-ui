import { useCallback, useState } from "react";
import { Link, useLocation } from "react-router";
import { useClickOutside } from "../../hooks/useClickOutside";
import { api } from "../../lib/api";
import { run } from "../../lib/run";
import { useAuth } from "../../stores/auth";

export default function UserMenu() {
  const { user, clear } = useAuth();
  const [openAt, setOpenAt] = useState(null);
  const { key } = useLocation();
  const open = openAt === key;
  const ref = useClickOutside(useCallback(() => setOpenAt(null), []));

  const logout = () =>
    run(async () => {
      await api.post("/auth/logout");
      clear();
    }, "Đã đăng xuất");

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpenAt(open ? null : key)}
        aria-label="Tài khoản"
        aria-expanded={open}
        className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-brand-100 text-brand-700 hover:bg-brand-200"
      >
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c1.5-4 4.5-6 8-6s6.500 2 8 6" />
          </svg>
        )}
      </button>
      {open && (
        <div className="absolute right-0 top-full z-30 mt-2 w-52 rounded-2xl border border-brand-200 bg-white p-2 text-sm shadow-xl">
          <Link
            to="/account"
            className="block truncate rounded-xl px-3 py-2 font-semibold hover:bg-brand-50"
          >
            {user.fullName}
          </Link>
          <button
            onClick={logout}
            className="w-full rounded-xl px-3 py-2 text-left font-semibold text-accent hover:bg-brand-50"
          >
            Đăng xuất
          </button>
        </div>
      )}
    </div>
  );
}
