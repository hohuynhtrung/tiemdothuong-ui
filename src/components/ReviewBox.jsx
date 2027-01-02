import { useState } from "react";
import toast from "react-hot-toast";
import Button from "./ui/Button";
import { useFetch } from "../hooks/useFetch";
import { api } from "../lib/api";
import { run } from "../lib/run";
import { useAuth } from "../stores/auth";
import { useLoginModal } from "../stores/loginModal";

function Form({ slug, onDone }) {
  const { data, reload } = useFetch(`/products/${slug}/reviewable`);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const allowed = Boolean(data?.orderItemId);

  async function submit(e) {
    e.preventDefault();
    if (!rating) return toast.error("Hãy chọn số sao");
    setLoading(true);
    const ok = await run(
      () =>
        api.post("/reviews", {
          orderItemId: data.orderItemId,
          rating,
          comment,
        }),
      "Cảm ơn bạn đã đánh giá",
    );
    setLoading(false);
    if (!ok) return;
    setRating(0);
    setComment("");
    reload();
    onDone();
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="text-3xl">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            disabled={!allowed}
            aria-label={`${n} sao`}
            aria-pressed={n === rating}
            onClick={() => setRating(n)}
            className={`${n <= rating ? "text-accent" : "text-brand-200"} disabled:cursor-not-allowed`}
          >
            ★
          </button>
        ))}
      </div>
      <textarea
        value={comment}
        disabled={!allowed}
        maxLength={1000}
        rows={4}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Cảm nhận của bạn về sản phẩm"
        className="w-full rounded-xl border border-brand-200 bg-white p-3 text-sm outline-none focus:border-brand-500 disabled:opacity-60"
      />
      {data && !allowed && (
        <p className="text-sm italic text-ink/60">
          Bạn có thể đánh giá sau khi mua và nhận sản phẩm này. Mỗi lần mua được
          đánh giá một lần.
        </p>
      )}
      <Button loading={loading} disabled={!allowed}>
        Gửi đánh giá
      </Button>
    </form>
  );
}

export default function ReviewBox({ slug, onDone }) {
  const user = useAuth((s) => s.user);
  return (
    <section className="mt-8 rounded-3xl bg-brand-50 p-6">
      <h3 className="mb-3 text-lg font-bold">Viết đánh giá</h3>
      {user ? (
        <Form slug={slug} onDone={onDone} />
      ) : (
        <Button
          onClick={() => useLoginModal.getState().show(`/products/${slug}`)}
        >
          Đăng nhập để đánh giá
        </Button>
      )}
    </section>
  );
}
