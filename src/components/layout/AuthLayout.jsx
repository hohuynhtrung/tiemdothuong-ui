import { Link, Outlet } from "react-router";
import { useSession } from "../../hooks/useSession";

export default function AuthLayout() {
  const ready = useSession();
  return (
    <div className="flex min-h-screen flex-col bg-brand-50">
      <header className="flex items-center justify-between p-5">
        <Link to="/" className="text-xl font-extrabold text-brand-700">
          Tiệm đồ <span className="accent-line">thường</span>
        </Link>
        <Link to="/" className="text-sm font-semibold text-brand-700">
          Về trang chủ
        </Link>
      </header>
      <main className="flex flex-1 flex-col justify-center">
        {ready ? <Outlet /> : <p className="text-center">Đang tải...</p>}
      </main>
    </div>
  );
}
