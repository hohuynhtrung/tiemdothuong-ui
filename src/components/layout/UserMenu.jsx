import { useCallback, useState } from "react";
import { Link, useLocation } from "react-router";
import { useClickOutside } from "../../hooks/useClickOutside";
import { api } from "../../lib/api";
import { run } from "../../lib/run";
import { useAuth } from "../../stores/auth";
import { UserIcon } from "../icons";

const item =
  "block w-full rounded-xl px-3 py-2 text-left font-semibold hover:bg-brand-50";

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
          <UserIcon />
        )}
      </button>
      {open && (
        <div className="absolute right-0 top-full z-30 mt-2 w-56 rounded-2xl border border-brand-200 bg-white p-2 text-sm shadow-xl">
          <Link
            to="/orders"
            title="Đơn hàng của tôi"
            className={`${item} flex! items-center gap-2`}
          >
            <span className="text-brand-700">
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt=""
                  className="h-10 w-10 object-cover"
                />
              ) : (
                <UserIcon />
              )}
            </span>
            <span className="truncate">{user.fullName}</span>
          </Link>
          <Link to="/account" className={item}>
            Cài đặt
          </Link>
          <button onClick={logout} className={`${item} text-accent`}>
            Đăng xuất
          </button>
        </div>
      )}
    </div>
  );
}
