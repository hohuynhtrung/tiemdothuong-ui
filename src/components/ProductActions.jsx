import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import Price from "./Price";
import VariantPicker from "./VariantPicker";
import Button from "./ui/Button";
import { useAddToCart } from "../hooks/useAddToCart";
import { useVariant } from "../hooks/useVariant";
import { api } from "../lib/api";
import { run } from "../lib/run";
import { useAuth } from "../stores/auth";
import { useCounts } from "../stores/counts";
import { useLoginModal } from "../stores/loginModal";
import { useOverlay } from "../stores/overlay";

export default function ProductActions({ product }) {
  const picker = useVariant(product.variants);
  const { first, variant, quantity } = picker;
  const { add, adding } = useAddToCart();
  const user = useAuth((s) => s.user);
  const version = useCounts((s) => s.version);
  const { pathname } = useLocation();
  const [liked, setLiked] = useState(false);
  const [inCart, setInCart] = useState(0);

  useEffect(() => {
    if (!user) return;
    api
      .get("/wishlist")
      .then(({ data }) =>
        setLiked(data.some((i) => i.productId === product.id)),
      )
      .catch(() => {});
  }, [user, product.id]);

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

  const requireLogin = () => useLoginModal.getState().show(pathname);

  async function addToCart() {
    if (!user) return requireLogin();
    if (await add(variant.id, quantity)) useOverlay.getState().openCart();
  }

  async function toggleWishlist() {
    if (!user) return requireLogin();
    const ok = await run(
      () =>
        liked
          ? api.delete(`/wishlist/${product.id}`)
          : api.post("/wishlist", { productId: product.id }),
      liked ? "Đã bỏ yêu thích" : "Đã thêm vào yêu thích",
    );
    if (ok) setLiked(!liked);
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
        <Button variant="outline" onClick={toggleWishlist}>
          {user && liked ? "Bỏ yêu thích" : "Yêu thích"}
        </Button>
      </div>
    </div>
  );
}
