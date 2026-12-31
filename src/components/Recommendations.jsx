import ProductGrid from "./ProductGrid";
import { useFetch } from "../hooks/useFetch";
import { useCounts } from "../stores/counts";

export default function Recommendations({ source, title }) {
  const version = useCounts((s) => s.version);
  const { data } = useFetch(`/recommendations?source=${source}&v=${version}`);
  if (!data?.length) return null;

  return (
    <section className="mt-14">
      <h2 className="mb-6 text-2xl font-extrabold">
        <span className="accent-line">{title}</span>
      </h2>
      <ProductGrid items={data} />
    </section>
  );
}
