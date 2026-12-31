import { useLike } from "../hooks/useLike";
import { HeartIcon } from "./icons";

export default function HeartButton({ productId, className = "" }) {
  const { liked, busy, toggle } = useLike(productId);

  return (
    <button
      onClick={toggle}
      disabled={busy}
      aria-pressed={liked}
      aria-label={liked ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-accent shadow-lg transition hover:scale-110 disabled:opacity-60 ${className}`}
    >
      <HeartIcon filled={liked} />
    </button>
  );
}
