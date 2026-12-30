import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import toast from "react-hot-toast";
import { api, errorMessage } from "../../lib/api";
import { useAuth } from "../../stores/auth";

const linkClass = ({ isActive }) =>
  `text-sm font-medium hover:text-brand-700 ${isActive ? "accent-line" : ""}`;

export default function Header() {
  const { user, clear } = useAuth();
  const [openAt, setOpenAt] = useState(null);
  const { key } = useLocation();
  const open = openAt === key; // tự đóng khi chuyển trang

  async function logout() {
    try {
      await api.post("/auth/logout");
      clear();
      toast.success("Đã đăng xuất");
    } catch (err) {
      toast.error(errorMessage(err));
    }
  }

  const links = (
    <>
      <NavLink to="/products" className={linkClass}>
        Sản phẩm
      </NavLink>
      <NavLink to="/wishlist" className={linkClass}>
        Yêu thích
      </NavLink>
      <NavLink to="/cart" className={linkClass}>
        Giỏ hàng
      </NavLink>
      {user ? (
        <>
          <NavLink to="/notifications" className={linkClass}>
            Thông báo
          </NavLink>
          <NavLink to="/account" className={linkClass}>
            {user.fullName}
          </NavLink>
          <button
            onClick={logout}
            className="text-left text-sm font-medium text-accent"
          >
            Đăng xuất
          </button>
        </>
      ) : (
        <Link
          to="/login"
          className="rounded-full bg-accent px-5 py-2 text-center text-sm font-semibold text-white"
        >
          Đăng nhập
        </Link>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-20 border-b border-brand-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="text-xl font-extrabold text-brand-700">
          Tiệm đồ <span className="accent-line">thường</span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">{links}</nav>
        <button
          className="text-sm font-semibold text-brand-700 md:hidden"
          onClick={() => setOpenAt(open ? null : key)}
          aria-expanded={open}
        >
          {open ? "Đóng" : "Menu"}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 border-t border-brand-100 p-4 md:hidden">
          {links}
        </nav>
      )}
    </header>
  );
}
