import { Suspense } from "react";
import { Outlet, ScrollRestoration } from "react-router";
import Header from "./Header";
import ChatBot from "../ChatBot";
import LoginModal from "../LoginModal";
import { useSession } from "../../hooks/useSession";
import ShopOverlays from "../ShopOverlays";
import ConfirmModal from "../ConfirmModal";
import ShopChat from "../ShopChat";
import Footer from "./Footer";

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
      <Footer />
      <ShopOverlays />
      <ShopChat />
      <ChatBot />
      <LoginModal />
      <ConfirmModal />
      <ScrollRestoration />
    </div>
  );
}
