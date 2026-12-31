import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import Price from "./Price";
import VariantPicker from "./VariantPicker";
import Button from "./ui/Button";
import { useAddToCart } from "../hooks/useAddToCart";
import { useLike } from "../hooks/useLike";
import { useVariant } from "../hooks/useVariant";
import { api } from "../lib/api";
import { useAuth } from "../stores/auth";
import { useCounts } from "../stores/counts";
import { useLoginModal } from "../stores/loginModal";
import { useOverlay } from "../stores/overlay";

export default function ProductActions({ product }) {
  const picker = useVariant(product.variants);
  const { first, variant, quantity } = picker;
  const { add, adding } = useAddToCart();
  const { liked, busy, toggle } = useLike(product.id);
  const user = useAuth((s) => s.user);
  const version = useCounts((s) => s.version);
  const { pathname } = useLocation();
  const [inCart, setInCart] = useState(0);

  useEffect(() => {
    if (!user) return;
    api
      .get("/cart")
      .then(({ data }) =>
        setInCart(
          data.items
            .filter((i) => i.productId === product.id)
            .reduce((sum, i) => sum + i.quantity, 0),
        ),
      )
      .catch(() => {});
  }, [user, product.id, version]);

  async function addToCart() {
    if (!user) return useLoginModal.getState().show(pathname);
    if (await add(variant.id, quantity)) useOverlay.getState().openCart();
  }

  if (!first) return <p className="mt-6 text-accent">Sản phẩm tạm hết hàng.</p>;

  return (
    <div className="mt-4 space-y-6">
      <Price
        price={variant?.price ?? first.price}
        salePrice={product.salePrice}
        className="text-2xl"
      />
      <VariantPicker picker={picker} />
      {user && inCart > 0 && (
        <p className="text-sm font-semibold text-accent">
          Trong giỏ đã có {inCart} sản phẩm này
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Button
          loading={adding}
          disabled={!variant?.stock}
          onClick={addToCart}
          className="flex-1"
        >
          Thêm vào giỏ
        </Button>
        <Button variant="outline" disabled={busy} onClick={toggle}>
          {liked ? "Bỏ yêu thích" : "Yêu thích"}
        </Button>
      </div>
    </div>
  );
}
