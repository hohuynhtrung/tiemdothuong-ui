import { Link } from "react-router";
import Logo from "../Logo";
import { useFetch } from "../../hooks/useFetch";
import { POLICIES } from "../../lib/policies";
import { SHOP } from "../../lib/shop";
import { useAuth } from "../../stores/auth";
import { useLoginModal } from "../../stores/loginModal";

const linkClass = "hover:text-accent hover:underline underline-offset-4";

function Column({ title, children }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-bold uppercase tracking-wide">
        <span className="accent-line">{title}</span>
      </h3>
      <ul className="space-y-3 text-sm text-ink/70">{children}</ul>
    </div>
  );
}

export default function Footer() {
  const user = useAuth((s) => s.user);
  const { data: categories } = useFetch("/categories");

  const account = [
    ["/account", "Tài khoản"],
    ["/orders", "Đơn hàng của tôi"],
    ["/wishlist", "Yêu thích"],
  ];

  function guard(e, to) {
    if (user) return;
    e.preventDefault();
    useLoginModal.getState().show(to);
  }

  return (
    <footer className="mt-16 border-t border-brand-100 bg-brand-50">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-ink/70">{SHOP.slogan}</p>
        </div>

        <Column title="Mua sắm">
          <li>
            <Link to="/products" className={linkClass}>
              Tất cả sản phẩm
            </Link>
          </li>
          {categories?.slice(0, 5).map((c) => (
            <li key={c.id}>
              <Link to={`/products?category=${c.slug}`} className={linkClass}>
                {c.name}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/products?sort=best_selling" className={linkClass}>
              Bán chạy
            </Link>
          </li>
        </Column>

        <Column title="Hỗ trợ">
          <li>
            <Link to="/contact" className={linkClass}>
              Liên hệ
            </Link>
          </li>
          {Object.entries(POLICIES).map(([slug, p]) => (
            <li key={slug}>
              <Link to={`/policy/${slug}`} className={linkClass}>
                {p.title}
              </Link>
            </li>
          ))}
          {account.map(([to, label]) => (
            <li key={to}>
              <Link to={to} onClick={(e) => guard(e, to)} className={linkClass}>
                {label}
              </Link>
            </li>
          ))}
        </Column>

        <div className="col-span-2 lg:col-span-1">
          <Column title="Liên hệ">
            <li>Địa chỉ: {SHOP.address}</li>
            <li>
              Điện thoại:{" "}
              <a
                href={`tel:${SHOP.phone.replace(/\s/g, "")}`}
                className={linkClass}
              >
                {SHOP.phone}
              </a>
            </li>
            <li>
              Email:{" "}
              <a href={`mailto:${SHOP.email}`} className={linkClass}>
                {SHOP.email}
              </a>
            </li>
            <li>Giờ làm việc: {SHOP.hours}</li>
          </Column>
        </div>
      </div>

      <div className="border-t border-brand-200">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-5 text-sm sm:flex-row sm:justify-between">
          <p className="text-ink/60">
            © {new Date().getFullYear()} {SHOP.name}
          </p>
          <ul className="flex gap-2" aria-label="Phương thức thanh toán">
            {["COD", "VietQR", "SePay"].map((m) => (
              <li
                key={m}
                className="rounded-lg border border-brand-200 bg-white px-3 py-1 text-xs font-bold text-brand-700"
              >
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
