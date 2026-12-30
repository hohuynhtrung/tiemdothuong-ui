import { useState } from "react";
import { Link, useParams } from "react-router";
import ProductActions from "../components/ProductActions";
import Reviews from "../components/Reviews";
import { useFetch } from "../hooks/useFetch";

function Gallery({ images, name }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="aspect-4/5 overflow-hidden rounded-3xl bg-brand-50">
        {images.length ? (
          <img
            src={images[active].url}
            alt={name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full place-items-center p-8 text-center text-xl font-bold text-brand-700">
            {name}
          </div>
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={img.id}
              aria-label={`Ảnh ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-20 w-16 shrink-0 overflow-hidden rounded-xl border-2 ${i === active ? "border-accent" : "border-transparent"}`}
            >
              <img
                src={img.url}
                alt=""
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Detail({ slug }) {
  const { data: product, error } = useFetch(`/products/${slug}`);
  if (error) return <p className="py-32 text-center text-accent">{error}</p>;
  if (!product)
    return <p className="py-32 text-center text-brand-700">Đang tải...</p>;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid gap-8 md:grid-cols-2">
        <Gallery images={product.images} name={product.name} />
        <div>
          <Link
            to={`/products?category=${product.category.slug}`}
            className="text-sm text-brand-700"
          >
            {product.category.name}
          </Link>
          <h1 className="mt-1 text-3xl font-extrabold">{product.name}</h1>
          <p className="mt-2 text-sm text-ink/60">
            {product.brand.name} · Đã bán {product.soldCount}
            {product.ratingCount > 0 && ` · ${product.ratingAvg.toFixed(1)}/5`}
          </p>
          <ProductActions product={product} />
        </div>
      </div>

      <section className="mt-12 rounded-3xl bg-brand-50 p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold">
          <span className="accent-line">Mô tả</span>
        </h2>
        <p className="mt-6 whitespace-pre-line leading-relaxed">
          {product.description}
        </p>
        {product.specs && (
          <dl className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
            {Object.entries(product.specs).map(([k, v]) => (
              <div key={k} className="flex gap-2">
                <dt className="font-semibold">{k}:</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      <Reviews slug={slug} />
    </div>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  return <Detail key={slug} slug={slug} />;
}
