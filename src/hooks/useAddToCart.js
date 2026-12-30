import { useState } from "react";
import { api } from "../lib/api";
import { run } from "../lib/run";

export function useAddToCart() {
  const [adding, setAdding] = useState(false);

  async function add(variantId, quantity) {
    setAdding(true);
    const ok = await run(
      () => api.post("/cart", { variantId, quantity }),
      "Đã thêm vào giỏ hàng",
    );
    setAdding(false);
    return ok;
  }

  return { add, adding };
}
