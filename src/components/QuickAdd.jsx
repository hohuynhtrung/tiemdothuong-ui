import { Link } from "react-router";
import Overlay from "./Overlay";
import Price from "./Price";
import VariantPicker from "./VariantPicker";
import Button from "./ui/Button";
import { useAddToCart } from "../hooks/useAddToCart";
import { useFetch } from "../hooks/useFetch";
import { useVariant } from "../hooks/useVariant";
import { useOverlay } from "../stores/overlay";

function Content({ product }) {
  const picker = useVariant(product.variants);
  const { add, adding } = useAddToCart();
  const { variant, first, quantity } = picker;

  async function submit() {
    if (await add(variant.id, quantity)) useOverlay.getState().openCart();
  }

  if (!first) return <p className="text-accent">Sản phẩm tạm hết hàng.</p>;

  return (
    <div className="space-y-5">
      <div className="flex gap-4">
        <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-brand-50">
          {product.images[0] && (
            <img
              src={product.images[0].url}
              alt=""
              className="h-full w-full object-cover"
            />
          )}
        </div>
        <div>
          <p className="font-bold">{product.name}</p>
          <Price
            price={variant?.price ?? first.price}
            salePrice={product.salePrice}
            className="mt-1"
          />
          <Link
            to={`/products/${product.slug}`}
            className="text-sm font-semibold text-brand-700"
          >
            Xem chi tiết
          </Link>
        </div>
      </div>
      <VariantPicker picker={picker} />
      <Button
        className="w-full"
        loading={adding}
        disabled={!variant?.stock}
        onClick={submit}
      >
        Thêm vào giỏ
      </Button>
    </div>
  );
}

export default function QuickAdd({ slug }) {
  const close = useOverlay((s) => s.closeQuick);
  const { data, error } = useFetch(`/products/${slug}`);

  return (
    <Overlay
      onClose={close}
      label="Chọn nhanh"
      className="inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl p-6 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:w-[28rem] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl"
    >
      <button
        onClick={close}
        className="mb-3 ml-auto block text-sm font-semibold text-accent"
      >
        Đóng
      </button>
      {error && <p className="text-accent">{error}</p>}
      {!data && !error && (
        <p className="py-8 text-center text-brand-700">Đang tải...</p>
      )}
      {data && <Content product={data} />}
    </Overlay>
  );
}
