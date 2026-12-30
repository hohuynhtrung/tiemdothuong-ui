import { Link, useSearchParams } from "react-router";
import PageTitle from "../components/PageTitle";
import Addresses from "../components/account/Addresses";
import Password from "../components/account/Password";
import Profile from "../components/account/Profile";

const tabs = {
  profile: ["Thông tin", Profile],
  addresses: ["Địa chỉ", Addresses],
  password: ["Đổi mật khẩu", Password],
};
const itemClass =
  "shrink-0 rounded-xl px-4 py-3 text-left text-sm font-semibold";

export default function Account() {
  const [params, setParams] = useSearchParams();
  const tab = Object.hasOwn(tabs, params.get("tab"))
    ? params.get("tab")
    : "profile";
  const [title, Content] = tabs[tab];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <PageTitle>Cài đặt tài khoản</PageTitle>
      <div className="gap-8 md:grid md:grid-cols-[240px_1fr]">
        <aside className="mb-6 flex h-fit gap-2 overflow-x-auto rounded-2xl bg-brand-50 p-3 md:mb-0 md:flex-col">
          {Object.entries(tabs).map(([key, [label]]) => (
            <button
              key={key}
              onClick={() => setParams({ tab: key })}
              aria-current={key === tab ? "page" : undefined}
              className={`${itemClass} ${key === tab ? "bg-brand-500 text-white" : "hover:bg-white"}`}
            >
              {label}
            </button>
          ))}
          <Link to="/orders" className={`${itemClass} hover:bg-white`}>
            Đơn hàng của tôi
          </Link>
        </aside>
        <section className="min-w-0 rounded-2xl border border-brand-100 p-5 sm:p-8">
          <h2 className="mb-6 text-xl font-bold">{title}</h2>
          <Content />
        </section>
      </div>
    </div>
  );
}
