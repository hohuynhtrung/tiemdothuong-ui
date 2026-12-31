import { Link, NavLink } from "react-router";
import Logo from "../Logo";
import SearchBox from "./SearchBox";
import UserMenu from "./UserMenu";
import { useSyncCounts } from "../../hooks/useSyncCounts";
import { useAuth } from "../../stores/auth";
import { useCounts } from "../../stores/counts";
import { useLoginModal } from "../../stores/loginModal";

function Item({ to, label, count = 0, protectedLink, bottom }) {
  const user = useAuth((s) => s.user);

  function onClick(e) {
    if (protectedLink && !user) {
      e.preventDefault();
      useLoginModal.getState().show(to);
    }
  }

  const style = ({ isActive }) =>
    bottom
      ? `flex flex-1 justify-center border-t-4 pb-4 pt-3 text-xs font-semibold ${isActive ? "border-accent text-accent" : "border-transparent"}`
      : `w-fit text-sm font-medium hover:text-brand-700 ${isActive ? "accent-line" : ""}`;

  return (
    <NavLink to={to} end={to === "/"} onClick={onClick} className={style}>
      <span className="relative whitespace-nowrap">
        {label}
        {count > 0 && (
          <span className="absolute -right-3 -top-3 min-w-4 rounded-full bg-accent px-1 text-center text-[10px] font-bold leading-4 text-white">
            {count > 99 ? "99+" : count}
          </span>
        )}
      </span>
    </NavLink>
  );
}

export default function Header() {
  const user = useAuth((s) => s.user);
  const { cart, wishlist, unread } = useCounts();
  useSyncCounts();

  const links = [
    { to: "/products", label: "Sản phẩm" },
    {
      to: "/wishlist",
      label: "Yêu thích",
      count: wishlist,
      protectedLink: true,
    },
    { to: "/cart", label: "Giỏ hàng", count: cart, protectedLink: true },
    {
      to: "/notifications",
      label: "Thông báo",
      count: unread,
      protectedLink: true,
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-brand-100 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3">
          <Link to="/" className="mr-auto lg:mr-0">
            <Logo />
          </Link>
          <div className="order-last w-full lg:order-0 lg:w-auto lg:flex-1">
            <div className="mx-auto max-w-md">
              <SearchBox />
            </div>
          </div>
          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <Item key={l.to} {...l} />
            ))}
          </nav>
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
      </header>
      <nav
        aria-label="Menu chính"
        className="fixed inset-x-0 bottom-0 z-20 flex border-t border-brand-100 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <Item to="/" label="Trang chủ" bottom />
        {links.map((l) => (
          <Item key={l.to} {...l} bottom />
        ))}
      </nav>
    </>
  );
}
