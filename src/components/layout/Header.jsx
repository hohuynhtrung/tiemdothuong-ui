import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import SearchBox from "./SearchBox";
import UserMenu from "./UserMenu";
import { useSyncCounts } from "../../hooks/useSyncCounts";
import { useAuth } from "../../stores/auth";
import { useCounts } from "../../stores/counts";
import { useLoginModal } from "../../stores/loginModal";

function Item({ to, label, count = 0, protectedLink }) {
  const user = useAuth((s) => s.user);

  function onClick(e) {
    if (protectedLink && !user) {
      e.preventDefault();
      useLoginModal.getState().show(to);
    }
  }

  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `relative w-fit text-sm font-medium hover:text-brand-700 ${isActive ? "accent-line" : ""}`
      }
    >
      {label}
      {count > 0 && (
        <span className="absolute -right-4 -top-3 min-w-5 rounded-full bg-accent px-1 text-center text-[11px] font-bold leading-5 text-white">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </NavLink>
  );
}

export default function Header() {
  const user = useAuth((s) => s.user);
  const { cart, wishlist, unread } = useCounts();
  const [openAt, setOpenAt] = useState(null);
  const { key } = useLocation();
  const open = openAt === key;
  useSyncCounts();

  const links = (
    <>
      <Item to="/products" label="Sản phẩm" />
      <Item to="/wishlist" label="Yêu thích" count={wishlist} protectedLink />
      <Item to="/cart" label="Giỏ hàng" count={cart} protectedLink />
      {user && <Item to="/notifications" label="Thông báo" count={unread} />}
    </>
  );

  return (
    <header className="sticky top-0 z-20 border-b border-brand-100 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3">
        <Link
          to="/"
          className="mr-auto text-xl font-extrabold text-brand-700 lg:mr-0"
        >
          Tiệm đồ <span className="accent-line">thường</span>
        </Link>
        <div className="order-last w-full lg:order-none lg:w-auto lg:flex-1">
          <div className="mx-auto max-w-md">
            <SearchBox />
          </div>
        </div>
        <nav className="hidden items-center gap-8 lg:flex">{links}</nav>
        <button
          className="text-sm font-semibold text-brand-700 lg:hidden"
          onClick={() => setOpenAt(open ? null : key)}
          aria-expanded={open}
        >
          {open ? "Đóng" : "Menu"}
        </button>
        {user ? (
          <UserMenu />
        ) : (
          <Link
            to="/login"
            className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white"
          >
            Đăng nhập
          </Link>
        )}
      </div>
      {open && (
        <nav className="flex flex-col gap-5 border-t border-brand-100 p-4 lg:hidden">
          {links}
        </nav>
      )}
    </header>
  );
}
