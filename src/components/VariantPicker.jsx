const chip = (active) =>
  `min-w-12 rounded-full border px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:line-through disabled:opacity-40 ${
    active
      ? "border-accent bg-accent text-white"
      : "border-brand-200 hover:border-brand-500"
  }`;

export default function VariantPicker({ picker }) {
  const {
    colors,
    sizes,
    color,
    size,
    variant,
    quantity,
    setQuantity,
    pickColor,
    pickSize,
    find,
  } = picker;

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-sm">
          Màu: <b>{color}</b>
        </p>
        <div className="flex flex-wrap gap-2">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => pickColor(c)}
              className={chip(c === color)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm">
          Size: <b>{size}</b>
        </p>
        <div className="flex flex-wrap gap-2">
          {sizes.map((s) => (
            <button
              key={s}
              disabled={!find(color, s)?.stock}
              onClick={() => pickSize(s)}
              className={chip(s === size)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center rounded-full border border-brand-200">
          <button
            aria-label="Giảm"
            className="px-4 py-2"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            −
          </button>
          <span className="w-8 text-center">{quantity}</span>
          <button
            aria-label="Tăng"
            className="px-4 py-2"
            onClick={() =>
              setQuantity((q) => Math.min(q + 1, variant?.stock || 1, 99))
            }
          >
            +
          </button>
        </div>
        <p className="text-sm text-ink/70">
          {variant?.stock
            ? `Còn ${variant.stock} sản phẩm`
            : "Phân loại này đã hết"}
        </p>
      </div>
    </div>
  );
}
