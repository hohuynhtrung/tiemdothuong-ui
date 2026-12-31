import { Suspense } from "react";
import { Outlet, ScrollRestoration } from "react-router";
import Header from "./Header";
import ChatBot from "../ChatBot";
import LoginModal from "../LoginModal";
import { useSession } from "../../hooks/useSession";
import ShopOverlays from "../ShopOverlays";
import ConfirmModal from "../ConfirmModal";

export default function Layout() {
  const ready = useSession();
  const loading = (
    <p className="py-32 text-center text-brand-700">Đang tải...</p>
  );

  return (
    <div className="flex min-h-screen flex-col pb-16 lg:pb-0">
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
      <ShopOverlays />
      <ChatBot />
      <LoginModal />
      <ConfirmModal />
      <ScrollRestoration />
    </div>
  );
}
