import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";
import Price from "./Price";
import Button from "./ui/Button";
import { api, errorMessage } from "../lib/api";
import { useAuth } from "../stores/auth";

const chip = (active) =>
  `min-w-12 rounded-full border px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:line-through disabled:opacity-40 ${
    active
      ? "border-accent bg-accent text-white"
      : "border-brand-200 hover:border-brand-500"
  }`;

export default function ProductActions({ product }) {
  const { variants } = product;
  const first = variants.find((v) => v.stock > 0) ?? variants[0];
  const [color, setColor] = useState(first?.color);
  const [size, setSize] = useState(first?.size);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [liked, setLiked] = useState(false);
  const user = useAuth((s) => s.user);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const colors = [...new Set(variants.map((v) => v.color))];
  const sizes = [...new Set(variants.map((v) => v.size))];
  const find = (c, s) => variants.find((v) => v.color === c && v.size === s);
  const variant = find(color, size);

  useEffect(() => {
    if (!user) return;
    api
      .get("/wishlist")
      .then(({ data }) =>
        setLiked(data.some((i) => i.productId === product.id)),
      )
      .catch(() => {});
  }, [user, product.id]);

  function pickColor(c) {
    setColor(c);
    setQuantity(1);
    if (!find(c, size)?.stock) {
      const next = variants.find((v) => v.color === c && v.stock > 0);
      if (next) setSize(next.size);
    }
  }

  const requireLogin = () => navigate("/login", { state: { from: pathname } });

  async function addToCart() {
    if (!user) return requireLogin();
    setAdding(true);
    try {
      await api.post("/cart", { variantId: variant.id, quantity });
      toast.success("Đã thêm vào giỏ hàng");
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setAdding(false);
    }
  }

  async function toggleWishlist() {
    if (!user) return requireLogin();
    try {
      if (liked) await api.delete(`/wishlist/${product.id}`);
      else await api.post("/wishlist", { productId: product.id });
      setLiked(!liked);
      toast.success(liked ? "Đã bỏ yêu thích" : "Đã thêm vào yêu thích");
    } catch (err) {
      toast.error(errorMessage(err));
    }
  }

  if (!first) return <p className="mt-6 text-accent">Sản phẩm tạm hết hàng.</p>;

  return (
    <div className="mt-4 space-y-6">
      <Price
        price={variant?.price ?? first.price}
        salePrice={product.salePrice}
        className="text-2xl"
      />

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
              onClick={() => {
                setSize(s);
                setQuantity(1);
              }}
              className={chip(s === size)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-ink/70">
        {variant?.stock
          ? `Còn ${variant.stock} sản phẩm`
          : "Phân loại này đã hết"}
      </p>

      <div className="flex flex-wrap items-center gap-3">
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
