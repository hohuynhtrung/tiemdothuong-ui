import { vnd } from "../lib/format";

export default function Price({ price, salePrice, className = "" }) {
  const onSale = salePrice != null && salePrice < price;
  return (
    <p className={`flex flex-wrap items-baseline gap-2 ${className}`}>
      <span className={`font-bold ${onSale ? "text-accent" : ""}`}>
        {vnd(onSale ? salePrice : price)}
      </span>
      {onSale && <s className="text-[0.8em] text-ink/50">{vnd(price)}</s>}
    </p>
  );
}
