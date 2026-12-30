import { useSearchParams } from "react-router";
import PageTitle from "../components/PageTitle";
import Addresses from "../components/account/Addresses";
import Orders from "../components/account/Orders";
import Password from "../components/account/Password";
import Profile from "../components/account/Profile";

const tabs = {
  orders: ["Đơn hàng của tôi", Orders],
  addresses: ["Địa chỉ", Addresses],
  profile: ["Thông tin", Profile],
  password: ["Đổi mật khẩu", Password],
};

export default function Account() {
  const [params, setParams] = useSearchParams();
  const tab = Object.hasOwn(tabs, params.get("tab"))
    ? params.get("tab")
    : "orders";
  const Content = tabs[tab][1];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <PageTitle>Tài khoản</PageTitle>
      <div className="mb-8 flex gap-2 overflow-x-auto">
        {Object.entries(tabs).map(([key, [label]]) => (
          <button
            key={key}
            onClick={() => setParams({ tab: key })}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${key === tab ? "bg-brand-500 text-white" : "bg-brand-50"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <Content />
    </div>
  );
}
