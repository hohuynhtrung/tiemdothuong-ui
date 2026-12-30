import { Link } from "react-router";
import BannerSlider from "../components/BannerSlider";
import ProductGrid from "../components/ProductGrid";
import { useCountdown } from "../hooks/useCountdown";
import { useFetch } from "../hooks/useFetch";

function Section({ title, extra, children }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-extrabold">
          <span className="accent-line">{title}</span>
        </h2>
        {extra}
      </div>
      {children}
    </section>
  );
}

function FlashSale({ sale }) {
  const { days, time } = useCountdown(sale.endsAt);
  return (
    <div className="bg-brand-50">
      <Section
        title={sale.name}
        extra={
          <p className="rounded-full bg-accent px-4 py-2 text-sm font-semibold tabular-nums text-white">
            Còn {days > 0 && `${days} ngày `}
            {time}
          </p>
        }
      >
        <ProductGrid items={sale.items} />
      </Section>
    </div>
  );
}

export default function Home() {
  const { data, error } = useFetch("/home");

  return (
    <>
      <BannerSlider />
      {error && <p className="py-10 text-center text-accent">{error}</p>}
      {!data && !error && (
        <p className="py-10 text-center text-brand-700">Đang tải...</p>
      )}
      {data && (
        <>
          <Section title="Danh mục">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {data.categories.map((c) => (
                <Link
                  key={c.id}
                  to={`/products?category=${c.slug}`}
                  className="relative grid h-32 place-items-center overflow-hidden rounded-2xl border border-brand-200 bg-brand-50 text-lg font-bold hover:border-brand-500"
                >
                  {c.imageUrl && (
                    <img
                      src={c.imageUrl}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                  <span className="relative rounded-full bg-white/90 px-4 py-1">
                    {c.name}
                  </span>
                </Link>
              ))}
            </div>
          </Section>
          {data.flashSale?.items.length > 0 && (
            <FlashSale sale={data.flashSale} />
          )}
          <Section title="Nổi bật">
            <ProductGrid items={data.featured} />
          </Section>
          <Section title="Bán chạy">
            <ProductGrid items={data.bestSellers} />
          </Section>
        </>
      )}
    </>
  );
}
