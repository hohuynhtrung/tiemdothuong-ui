import { useState } from "react";
import { Link } from "react-router";
import PageTitle from "../components/PageTitle";
import { useFetch } from "../hooks/useFetch";
import { api } from "../lib/api";
import { vnd } from "../lib/format";
import { run } from "../lib/run";
import Recommendations from "../components/Recommendations";
import { useCounts } from "../stores/counts";

export default function Cart() {
  const version = useCounts((s) => s.version);
  const { data, error, reload } = useFetch(`/cart?v=${version}`);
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
    <div className="mx-auto max-w-4xl px-4 py-8">
      <PageTitle>Giỏ hàng</PageTitle>
      {error && <p className="text-accent">{error}</p>}
      {data?.items.length === 0 && (
        <p>
          Giỏ hàng trống.{" "}
          <Link to="/products" className="font-semibold text-accent">
            Mua sắm ngay
          </Link>
        </p>
      )}
      {data?.items.map((item) => (
        <div
          key={item.id}
          className="flex gap-4 border-b border-brand-100 py-4"
        >
          <div className="h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-brand-50">
            {item.imageUrl && (
              <img
                src={item.imageUrl}
                alt=""
                className="h-full w-full object-cover"
              />
            )}
          </div>
          <div className="flex-1 text-sm">
            <Link to={`/products/${item.slug}`} className="font-semibold">
              {item.productName}
            </Link>
            <p className="text-ink/60">
              {item.color}, {item.size}
            </p>
            <p className="font-bold text-accent">{vnd(item.price)}</p>
            {!item.available && (
              <p className="text-accent">Không đủ hàng (còn {item.stock})</p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <div className="rounded-full border border-brand-200">
                <button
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
          <p className="text-sm font-bold">{vnd(item.lineTotal)}</p>
        </div>
      ))}
      {data?.items.length > 0 && (
        <div className="mt-6 flex flex-col items-end gap-4">
          <p className="text-lg">
            Tạm tính: <b>{vnd(data.subtotal)}</b>
          </p>
          {data.items.every((i) => i.available) && (
            <Link
              to="/checkout"
              className="rounded-full bg-accent px-8 py-3 font-semibold text-white hover:bg-accent-dark"
            >
              Thanh toán
            </Link>
          )}
        </div>
      )}
      <Recommendations source="cart" title="Có thể bạn cần" />
    </div>
  );
}
