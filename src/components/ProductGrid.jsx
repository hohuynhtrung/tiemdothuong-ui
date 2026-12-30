import ProductCard from "./ProductCard";

export default function ProductGrid({
  items,
  className = "grid-cols-2 md:grid-cols-4",
}) {
  return (
    <div className={`grid gap-x-4 gap-y-8 ${className}`}>
      {items.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
