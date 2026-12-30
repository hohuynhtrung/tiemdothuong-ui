import { useEffect } from "react";
import { useLocation } from "react-router";
import CartDrawer from "./CartDrawer";
import QuickAdd from "./QuickAdd";
import { useOverlay } from "../stores/overlay";

export default function ShopOverlays() {
  const { cartOpen, quickSlug } = useOverlay();
  const { key } = useLocation();

  // chuyển trang thì đóng hết
  useEffect(() => {
    useOverlay.getState().closeCart();
    useOverlay.getState().closeQuick();
  }, [key]);

  return (
    <>
      {quickSlug && <QuickAdd key={quickSlug} slug={quickSlug} />}
      {cartOpen && <CartDrawer />}
    </>
  );
}
