import { useState } from "react";
import { Link } from "react-router";
import Overlay from "./Overlay";
import { useFetch } from "../hooks/useFetch";
import { api } from "../lib/api";
import { vnd } from "../lib/format";
import { run } from "../lib/run";
import { useOverlay } from "../stores/overlay";

export default function CartDrawer() {
  const close = useOverlay((s) => s.closeCart);
  const { data, error, reload } = useFetch("/cart");
  const [busy, setBusy] = useState(false);

  async function change(action, message) {
    setBusy(true);
    await run(action, message);
    reload();
    setBusy(false);
  }
  const setQuantity = (item, quantity) =>
    change(
      () => api.patch(`/cart/${item.id}`, { quantity }),
      "Đã cập nhật giỏ hàng",
    );

  return (
    <Overlay
      onClose={close}
      label="Giỏ hàng"
      className="inset-y-0 right-0 flex w-full max-w-md flex-col shadow-2xl transition-transform duration-300 starting:translate-x-full"
    >
      <div className="flex items-center justify-between border-b border-brand-100 p-5">
        <h2 className="text-xl font-extrabold">
          <span className="accent-line">Giỏ hàng</span>
        </h2>
        <button onClick={close} className="text-sm font-semibold text-accent">
          Đóng
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5">
        {error && <p className="py-5 text-accent">{error}</p>}
        {!data && !error && <p className="py-5 text-brand-700">Đang tải...</p>}
        {data?.items.length === 0 && <p className="py-5">Giỏ hàng trống.</p>}
        {data?.items.map((item) => (
          <div
            key={item.id}
            className="flex gap-3 border-b border-brand-100 py-4 text-sm"
          >
            <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-brand-50">
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt=""
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <div className="flex-1">
              <Link
                to={`/products/${item.slug}`}
                onClick={close}
                className="font-semibold"
              >
                {item.productName}
              </Link>
              <p className="text-ink/60">
                {item.color}, {item.size}
              </p>
              <p className="font-bold text-accent">{vnd(item.price)}</p>
              {!item.available && (
                <p className="text-accent">Không đủ hàng (còn {item.stock})</p>
              )}
              <div className="mt-2 flex items-center justify-between">
                <div className="rounded-full border border-brand-200">
                  <button
                    aria-label="Giảm"
                    disabled={busy || item.quantity <= 1}
                    onClick={() => setQuantity(item, item.quantity - 1)}
                    className="px-3 py-1 disabled:opacity-40"
                  >
                    −
                  </button>
                  <span className="inline-block w-8 text-center">
                    {item.quantity}
                  </span>
                  <button
                    aria-label="Tăng"
                    disabled={busy || item.quantity >= Math.min(item.stock, 99)}
                    onClick={() => setQuantity(item, item.quantity + 1)}
                    className="px-3 py-1 disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
                <button
                  disabled={busy}
                  onClick={() =>
                    change(() => api.delete(`/cart/${item.id}`), "Đã xóa")
                  }
                  className="font-semibold text-accent"
                >
                  Xóa
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {data?.items.length > 0 && (
        <div className="space-y-3 border-t border-brand-100 bg-brand-50 p-5">
          <p className="flex justify-between">
            Tạm tính <b className="text-lg">{vnd(data.subtotal)}</b>
          </p>
          {data.items.every((i) => i.available) && (
            <Link
              to="/checkout"
              onClick={close}
              className="block rounded-full bg-accent py-3 text-center font-semibold text-white hover:bg-accent-dark"
            >
              Thanh toán
            </Link>
          )}
          <Link
            to="/cart"
            onClick={close}
            className="block text-center text-sm font-semibold text-brand-700"
          >
            Xem giỏ hàng
          </Link>
        </div>
      )}
    </Overlay>
  );
}
