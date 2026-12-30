import { Suspense, useEffect } from "react";
import { Outlet, ScrollRestoration } from "react-router";
import Header from "./Header";
import { refreshSession } from "../../lib/api";
import { useAuth } from "../../stores/auth";
import ChatBot from "../../pages/ChatBot";

export default function Layout() {
  const ready = useAuth((s) => s.ready);

  useEffect(() => {
    refreshSession().catch(() => {}); // chưa đăng nhập thì bỏ qua
  }, []);

  const loading = (
    <p className="py-32 text-center text-brand-700">Đang tải...</p>
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {ready ? (
          <Suspense fallback={loading}>
            <Outlet />
          </Suspense>
        ) : (
          loading
        )}
      </main>
      <footer className="border-t border-brand-100 bg-brand-50 py-8 text-center text-sm text-ink/70">
        Tiệm đồ thường. Đồ cơ bản, mặc mỗi ngày.
      </footer>
      <ChatBot />
      <ScrollRestoration />
    </div>
  );
}
