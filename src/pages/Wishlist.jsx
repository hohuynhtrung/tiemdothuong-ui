import { Link } from "react-router";
import PageTitle from "../components/PageTitle";
import { useFetch } from "../hooks/useFetch";
import { api } from "../lib/api";
import { vnd } from "../lib/format";
import { run } from "../lib/run";

export default function Wishlist() {
  const { data, error, reload } = useFetch("/wishlist");

  async function remove(id) {
    await run(() => api.delete(`/wishlist/${id}`), "Đã bỏ yêu thích");
    reload();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <PageTitle>Yêu thích</PageTitle>
      {error && <p className="text-accent">{error}</p>}
      {data?.length === 0 && <p>Bạn chưa lưu sản phẩm nào.</p>}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {data?.map((p) => (
          <div key={p.productId}>
            <Link to={`/products/${p.slug}`}>
              <div className="aspect-4/5 overflow-hidden rounded-2xl bg-brand-50">
                {p.image && (
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <p className="mt-2 text-sm font-medium">{p.name}</p>
              <p className="font-bold">{vnd(p.price)}</p>
            </Link>
            <button
              onClick={() => remove(p.productId)}
              className="text-sm font-semibold text-accent"
            >
              Bỏ thích
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
