import { Link, NavLink } from "react-router";
import Badge from "../Badge";
import Logo from "../Logo";
import { CartIcon, HeartIcon, HomeIcon, ShirtIcon } from "../icons";
import NotificationMenu from "./NotificationMenu";
import SearchBox from "./SearchBox";
import UserMenu from "./UserMenu";
import { navClass } from "./navStyle";
import { useSyncCounts } from "../../hooks/useSyncCounts";
import { useAuth } from "../../stores/auth";
import { useCounts } from "../../stores/counts";
import { useLoginModal } from "../../stores/loginModal";

function Item({ to, label, Icon, count, protectedLink, bottom }) {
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
      end={to === "/"}
      onClick={onClick}
      title={label}
      aria-label={count ? `${label} (${count})` : label}
      className={({ isActive }) => navClass(isActive, bottom)}
    >
      <span className="relative">
        <Icon size={24} />
        <Badge count={count} />
      </span>
      {bottom && <span>{label}</span>}
    </NavLink>
  );
}

export default function Header() {
  const user = useAuth((s) => s.user);
  const { cart, wishlist } = useCounts();
  useSyncCounts();

  const links = [
    { to: "/products", label: "Sản phẩm", Icon: ShirtIcon },
    {
      to: "/wishlist",
      label: "Yêu thích",
      Icon: HeartIcon,
      count: wishlist,
      protectedLink: true,
    },
    {
      to: "/cart",
      label: "Giỏ hàng",
      Icon: CartIcon,
      count: cart,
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
          <div className="order-last w-full lg:order-none lg:w-auto lg:flex-1">
            <div className="mx-auto max-w-md">
              <SearchBox />
            </div>
          </div>
          <nav className="hidden items-center gap-3 lg:flex">
            {links.map((l) => (
              <Item key={l.to} {...l} />
            ))}
            <NotificationMenu />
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
        <Item to="/" label="Trang chủ" Icon={HomeIcon} bottom />
        {links.map((l) => (
          <Item key={l.to} {...l} bottom />
        ))}
        <NotificationMenu bottom />
      </nav>
    </>
  );
}
