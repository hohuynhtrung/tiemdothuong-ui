import { Link } from "react-router";
import PageTitle from "../components/PageTitle";
import Recommendations from "../components/Recommendations";
import { useFetch } from "../hooks/useFetch";
import { api } from "../lib/api";
import { vnd } from "../lib/format";
import { run } from "../lib/run";
import { useCounts } from "../stores/counts";

export default function Wishlist() {
  const version = useCounts((s) => s.version);
  const { data, error } = useFetch(`/wishlist?v=${version}`);

  // api tự tăng version nên danh sách tự tải lại
  const remove = (id) =>
    run(() => api.delete(`/wishlist/${id}`), "Đã bỏ yêu thích");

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
      <Recommendations source="wishlist" title="Có thể bạn thích" />
    </div>
  );
}
