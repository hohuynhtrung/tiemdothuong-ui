import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";
import AddressForm from "../components/AddressForm";
import PageTitle from "../components/PageTitle";
import Button from "../components/ui/Button";
import { useFetch } from "../hooks/useFetch";
import { api, errorMessage } from "../lib/api";
import { vnd } from "../lib/format";
import OrderConfirmModal from "../components/OrderConfirmModal";

function Choice({ checked, onChange, name, children }) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-sm ${checked ? "border-brand-500 bg-brand-50" : "border-brand-200"}`}
    >
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="mt-1 accent-accent"
      />
      <span>{children}</span>
    </label>
  );
}

export default function Checkout() {
  const navigate = useNavigate();
  const { data: addresses, reload } = useFetch("/users/me/addresses");
  const [picked, setPicked] = useState(null);
  const [adding, setAdding] = useState(false);
  const [shippingMethod, setShipping] = useState("STANDARD");
  const [paymentMethod, setPayment] = useState("COD");
  const [code, setCode] = useState("");
  const [coupon, setCoupon] = useState("");
  const [note, setNote] = useState("");
  const [quote, setQuote] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [editing, setEditing] = useState(null); // null: đóng, {}: thêm mới

  const addressId = picked ?? addresses?.[0]?.id;
  const key = `${shippingMethod}|${coupon}`;

  useEffect(() => {
    let active = true;
    api
      .post("/checkout/preview", {
        shippingMethod,
        couponCode: coupon || undefined,
      })
      .then(
        ({ data }) =>
          active && setQuote({ ...data, key: `${shippingMethod}|${coupon}` }),
      )
      .catch((err) => {
        if (!active) return;
        toast.error(errorMessage(err));
        if (coupon) setCoupon("");
        else setError(errorMessage(err));
      });
    return () => {
      active = false;
    };
  }, [shippingMethod, coupon]);

  async function order() {
    setLoading(true);
    try {
      const { data } = await api.post("/orders", {
        addressId,
        shippingMethod,
        paymentMethod,
        couponCode: coupon || undefined,
        note,
      });
      toast.success("Đặt hàng thành công");
      navigate(`/orders/${data.code}`, { replace: true });
    } catch (err) {
      toast.error(errorMessage(err));
      setLoading(false);
    }
  }

  if (error)
    return (
      <p className="py-32 text-center">
        {error}.{" "}
        <Link to="/cart" className="text-accent">
          Về giỏ hàng
        </Link>
      </p>
    );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <PageTitle>Thanh toán</PageTitle>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <section className="space-y-3">
            <h2 className="font-bold">Địa chỉ nhận hàng</h2>
            {addresses?.map((a) => (
              <div key={a.id} className="flex items-start gap-3">
                <div className="flex-1">
                  <Choice
                    name="address"
                    checked={a.id === addressId}
                    onChange={() => setPicked(a.id)}
                  >
                    <b>{a.recipient}</b>, {a.phone}
                    <br />
                    {[a.street, a.ward, a.district, a.province]
                      .filter(Boolean)
                      .join(", ")}
                  </Choice>
                </div>
                <button
                  type="button"
                  onClick={() => setEditing(a)}
                  className="pt-4 text-sm font-semibold text-brand-700"
                >
                  Sửa
                </button>
              </div>
            ))}
            {editing || addresses?.length === 0 ? (
              <AddressForm
                key={editing?.id ?? "new"}
                address={editing?.id ? editing : undefined}
                onDone={(a) => {
                  setPicked(a.id);
                  setEditing(null);
                  reload();
                }}
                onCancel={
                  addresses?.length ? () => setEditing(null) : undefined
                }
              />
            ) : (
              <button
                onClick={() => setEditing({})}
                className="text-sm font-semibold text-accent"
              >
                Thêm địa chỉ mới
              </button>
            )}
          </section>
          <section className="space-y-3">
            <h2 className="font-bold">Giao hàng</h2>
            <Choice
              name="ship"
              checked={shippingMethod === "STANDARD"}
              onChange={() => setShipping("STANDARD")}
            >
              Tiêu chuẩn: 30.000đ, miễn phí từ 500.000đ
            </Choice>
            <Choice
              name="ship"
              checked={shippingMethod === "EXPRESS"}
              onChange={() => setShipping("EXPRESS")}
            >
              Nhanh: 50.000đ
            </Choice>
          </section>
          <section className="space-y-3">
            <h2 className="font-bold">Phương thức thanh toán</h2>
            <Choice
              name="pay"
              checked={paymentMethod === "COD"}
              onChange={() => setPayment("COD")}
            >
              Trả tiền khi nhận hàng (COD)
            </Choice>
            <Choice
              name="pay"
              checked={paymentMethod === "SEPAY"}
              onChange={() => setPayment("SEPAY")}
            >
              Chuyển khoản QR (SePay)
            </Choice>
          </section>
        </div>

        <aside className="h-fit space-y-4 rounded-3xl bg-brand-50 p-6 text-sm">
          {quote?.items.map((i) => (
            <p key={i.id} className="flex justify-between gap-3">
              <span>
                {i.productName} ({i.color}, {i.size}) x{i.quantity}
              </span>
              <span>{vnd(i.lineTotal)}</span>
            </p>
          ))}
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              setCoupon(code.trim().toUpperCase());
            }}
          >
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Mã giảm giá"
              className="min-w-0 flex-1 rounded-full border border-brand-200 bg-white px-4"
            />
            <Button variant="outline">Áp dụng</Button>
          </form>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={300}
            placeholder="Ghi chú cho shop"
            className="w-full rounded-xl border border-brand-200 bg-white p-3"
          />
          {quote && (
            <dl className="space-y-1 border-t border-brand-200 pt-3 [&>div]:flex [&>div]:justify-between">
              <div>
                <dt>Tạm tính</dt>
                <dd>{vnd(quote.subtotal)}</dd>
              </div>
              <div>
                <dt>Giảm giá</dt>
                <dd>-{vnd(quote.discount)}</dd>
              </div>
              <div>
                <dt>Phí ship</dt>
                <dd>{vnd(quote.shippingFee)}</dd>
              </div>
              <div className="text-lg font-bold text-accent">
                <dt>Tổng</dt>
                <dd>{vnd(quote.total)}</dd>
              </div>
            </dl>
          )}
          <p className="text-center text-sm italic text-ink/70">
            Giá bán đã bao gồm thuế VAT
          </p>
          <Button
            className="w-full cursor-pointer"
            disabled={!addressId || quote?.key !== key}
            onClick={() => setConfirming(true)}
          >
            Đặt hàng
          </Button>
        </aside>
        {confirming && quote && (
          <OrderConfirmModal
            address={addresses.find((a) => a.id === addressId)}
            paymentMethod={paymentMethod}
            total={quote.total}
            loading={loading}
            onConfirm={order}
            onClose={() => setConfirming(false)}
          />
        )}
      </div>
    </div>
  );
}
