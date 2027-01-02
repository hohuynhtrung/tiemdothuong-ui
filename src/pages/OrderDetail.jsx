import { useEffect, useState } from "react";
import { useParams } from "react-router";
import PageTitle from "../components/PageTitle";
import Button from "../components/ui/Button";
import { useFetch } from "../hooks/useFetch";
import { api } from "../lib/api";
import { vnd } from "../lib/format";
import { run } from "../lib/run";
import { PAYMENT, STATUS } from "../lib/status";
import { confirm } from "../stores/confirm";

const STEPS = ["PENDING", "CONFIRMED", "SHIPPING", "DELIVERED"];

function Payment({ code, onPaid }) {
  const { data, reload } = useFetch(`/orders/${code}/payment`);

  useEffect(() => {
    const id = setInterval(reload, 5000);
    return () => clearInterval(id);
  }, [reload]);
  useEffect(() => {
    if (data?.paymentStatus === "PAID") onPaid();
  }, [data?.paymentStatus, onPaid]);

  if (!data?.qrUrl) return null;
  return (
    <section className="my-6 rounded-3xl bg-brand-50 p-6 text-center">
      <p className="font-bold">Quét mã để thanh toán trong 30 phút</p>
      <img
        src={data.qrUrl}
        alt="Mã QR chuyển khoản"
        className="mx-auto my-4 w-64"
      />
      <div className="space-y-1 text-sm">
        <p>
          Ngân hàng: <b>{data.bank}</b>
        </p>
        <p>
          Số tài khoản: <b>{data.account}</b>
        </p>
        <p>
          Số tiền: <b>{vnd(data.total)}</b>
        </p>
        <p>
          Nội dung: <b className="text-accent">{data.description}</b>
        </p>
      </div>
    </section>
  );
}

function ReviewForm({ itemId, onDone }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    const ok = await run(
      () => api.post("/reviews", { orderItemId: itemId, rating, comment }),
      "Cảm ơn bạn đã đánh giá",
    );
    setLoading(false);
    if (ok) onDone();
  }

  return (
    <form onSubmit={submit} className="mt-3 space-y-2">
      <div className="text-2xl">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            aria-label={`${n} sao`}
            onClick={() => setRating(n)}
            className={n <= rating ? "text-accent" : "text-brand-200"}
          >
            ★
          </button>
        ))}
      </div>
      <textarea
        value={comment}
        maxLength={1000}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Cảm nhận của bạn"
        className="w-full rounded-xl border border-brand-200 p-3"
      />
      <Button loading={loading}>Gửi đánh giá</Button>
    </form>
  );
}

export default function OrderDetail() {
  const { code } = useParams();
  const { data: order, error, reload } = useFetch(`/orders/${code}`);
  const [cancelling, setCancelling] = useState(false);

  if (error) return <p className="py-32 text-center text-accent">{error}</p>;
  if (!order || order.code !== code)
    return <p className="py-32 text-center">Đang tải...</p>;

  async function cancel() {
    const ok = await confirm({
      title: "Hủy đơn hàng?",
      message: `Bạn có muốn hủy đơn ${code} không?`,
      confirmText: "Hủy đơn",
    });
    if (!ok) return;
    setCancelling(true);
    await run(() => api.post(`/orders/${code}/cancel`, {}), "Đã hủy đơn");
    reload();
    setCancelling(false);
  }

  const current = STEPS.indexOf(order.status);
  const a = order.shippingAddress;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <PageTitle>Đơn {order.code}</PageTitle>
      <p className="font-bold text-accent">
        {STATUS[order.status]}, {PAYMENT[order.paymentStatus].toLowerCase()}
      </p>

      {current >= 0 && (
        <ol className="mt-6 grid grid-cols-4 gap-2 text-center text-xs">
          {STEPS.map((s, i) => (
            <li
              key={s}
              className={`border-t-4 pt-2 ${i <= current ? "border-brand-500 font-semibold" : "border-brand-100 text-ink/50"}`}
            >
              {STATUS[s]}
            </li>
          ))}
        </ol>
      )}
      <ul className="mt-6 space-y-1 text-sm">
        {order.history.map((h) => (
          <li key={h.id}>
            <span className="text-ink/60">
              {new Date(h.createdAt).toLocaleString("vi-VN")}
            </span>{" "}
            {STATUS[h.status]}
            {h.note && `: ${h.note}`}
          </li>
        ))}
      </ul>

      {order.paymentMethod === "SEPAY" &&
        order.paymentStatus === "UNPAID" &&
        order.status === "PENDING" && <Payment code={code} onPaid={reload} />}

      <ul className="mt-6 divide-y divide-brand-100">
        {order.items.map((i) => (
          <li key={i.id} className="py-4 text-sm">
            <p className="flex justify-between gap-3">
              <span>
                <b>{i.productName}</b> ({i.color}, {i.size}) x{i.quantity}
              </span>
              <span>{vnd(i.price * i.quantity)}</span>
            </p>
            {i.review && (
              <p className="text-accent">Đã đánh giá {i.review.rating}/5</p>
            )}
            {i.canReview && <ReviewForm itemId={i.id} onDone={reload} />}
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-2xl bg-brand-50 p-5 text-sm">
        <p>
          {a.recipient}, {a.phone}
        </p>
        <p>
          {[a.street, a.ward, a.district, a.province]
            .filter(Boolean)
            .join(", ")}
        </p>
        <p className="mt-3">
          Giảm giá: {vnd(order.discount)}, phí ship: {vnd(order.shippingFee)}
        </p>
        <p className="text-lg font-bold">Tổng: {vnd(order.total)}</p>
      </div>
      {order.canCancel && (
        <Button
          variant="outline"
          className="mt-6"
          loading={cancelling}
          onClick={cancel}
        >
          Hủy đơn
        </Button>
      )}
    </div>
  );
}
