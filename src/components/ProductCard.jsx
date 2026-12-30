import { Link } from "react-router";
import Price from "./Price";

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-brand-50">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center p-4 text-center font-semibold text-brand-700">
            {product.name}
          </div>
        )}
        {!product.inStock && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-accent">
            Hết hàng
          </span>
        )}
      </div>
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
  );
}
