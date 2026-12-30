import { useState } from "react";

export function useVariant(variants) {
  const first = variants.find((v) => v.stock > 0) ?? variants[0];
  const [color, setColor] = useState(first?.color);
  const [size, setSize] = useState(first?.size);
  const [quantity, setQuantity] = useState(1);

  const find = (c, s) => variants.find((v) => v.color === c && v.size === s);

  function pickColor(c) {
    setColor(c);
    setQuantity(1);
    if (!find(c, size)?.stock) {
      const next = variants.find((v) => v.color === c && v.stock > 0);
      if (next) setSize(next.size);
    }
  }

  function pickSize(s) {
    setSize(s);
    setQuantity(1);
  }

  return {
    first,
    variant: find(color, size),
    color,
    size,
    quantity,
    setQuantity,
    pickColor,
    pickSize,
    find,
    colors: [...new Set(variants.map((v) => v.color))],
    sizes: [...new Set(variants.map((v) => v.size))],
  };
}
