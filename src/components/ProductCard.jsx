import { Link, useLocation } from "react-router";
import HeartButton from "./HeartButton";
import Price from "./Price";
import { useLike } from "../hooks/useLike";
import { useAuth } from "../stores/auth";
import { useLoginModal } from "../stores/loginModal";
import { useOverlay } from "../stores/overlay";

const reveal =
  "lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100";

export default function ProductCard({ product }) {
  const user = useAuth((s) => s.user);
  const { liked } = useLike(product.id);
  const { pathname, search } = useLocation();
  const to = `/products/${product.slug}`;

  function quickAdd() {
    if (!user) return useLoginModal.getState().show(pathname + search);
    useOverlay.getState().openQuick(product.slug);
  }

  return (
    <div className="group">
      <div className="relative">
        <Link
          to={to}
          className="block aspect-4/5 overflow-hidden rounded-2xl bg-brand-50"
        >
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <span className="grid h-full place-items-center p-4 text-center font-semibold text-brand-700">
              {product.name}
            </span>
          )}
        </Link>
        {!product.inStock && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-accent">
            Hết hàng
          </span>
        )}
        <div className="absolute inset-x-2 bottom-2 flex items-center justify-end gap-2">
          {product.inStock && (
            <button
              onClick={quickAdd}
              className={`h-9 flex-1 whitespace-nowrap rounded-full bg-white text-sm font-semibold text-accent shadow-lg transition hover:bg-accent hover:text-white ${reveal}`}
            >
              Chọn nhanh
            </button>
          )}
          {/* tim đã thích thì luôn hiện */}
          <HeartButton productId={product.id} className={liked ? "" : reveal} />
        </div>
      </div>
      <Link to={to} className="block">
        <p className="mt-3 text-xs text-ink/60">{product.brand.name}</p>
        <h3 className="line-clamp-2 text-sm font-medium group-hover:text-brand-700">
          {product.name}
        </h3>
        <Price
          price={product.price}
          salePrice={product.salePrice}
          className="mt-1"
        />
        <p className="text-xs text-ink/60">
          {product.ratingCount > 0
            ? `${product.ratingAvg.toFixed(1)}/5 (${product.ratingCount}) · `
            : ""}
          Đã bán {product.soldCount}
        </p>
      </Link>
    </div>
  );
}
