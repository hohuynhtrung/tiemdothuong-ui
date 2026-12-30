import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useClickOutside } from "../../hooks/useClickOutside";
import { useDebounce } from "../../hooks/useDebounce";
import { api, errorMessage } from "../../lib/api";
import { vnd } from "../../lib/format";

const MIN_CHARS = 1;

export default function SearchBox() {
  const [text, setText] = useState("");
  const [openAt, setOpenAt] = useState(null);
  const [result, setResult] = useState({ q: "" });
  const input = useRef(null);
  const navigate = useNavigate();
  const { key } = useLocation();

  const q = text.trim();
  const debounced = useDebounce(q, 500);
  const open = openAt === key && q.length >= MIN_CHARS; // tự đóng khi chuyển trang
  const loading = result.q !== q;
  const close = useCallback(() => setOpenAt(null), []);
  const ref = useClickOutside(close);

  useEffect(() => {
    if (debounced.length < MIN_CHARS) return;
    const controller = new AbortController();
    api
      .get("/products", {
        params: { q: debounced, limit: 6 },
        signal: controller.signal,
      })
      .then(({ data }) => setResult({ q: debounced, items: data.items }))
      .catch((err) => {
        if (!controller.signal.aborted)
          setResult({ q: debounced, error: errorMessage(err) });
      });
    return () => controller.abort();
  }, [debounced]);

  function submit(e) {
    e.preventDefault();
    if (!q) return;
    close();
    navigate(`/products?q=${encodeURIComponent(q)}`);
  }

  function clear() {
    setText("");
    input.current.focus();
  }

  return (
    <div
      ref={ref}
      className="relative w-full"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <form onSubmit={submit} role="search">
        <input
          ref={input}
          value={text}
          maxLength={100}
          onChange={(e) => {
            setText(e.target.value);
            setOpenAt(key);
          }}
          onFocus={() => setOpenAt(key)}
          placeholder="Tìm sản phẩm..."
          aria-label="Tìm sản phẩm"
          className="w-full rounded-full border border-brand-200 bg-brand-50 py-2.5 pl-5 pr-11 text-sm outline-none focus:border-brand-500 focus:bg-white"
        />
      </form>
      {text && (
        <button
          type="button"
          onClick={clear}
          aria-label="Xóa nội dung"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/50 hover:text-accent"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      )}

      {open && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 max-h-[60vh] overflow-y-auto rounded-2xl border border-brand-200 bg-white p-2 text-sm shadow-xl">
          {loading && <p className="p-3 text-ink/60">Đang tìm...</p>}
          {!loading && result.error && (
            <p className="p-3 text-accent">{result.error}</p>
          )}
          {!loading && result.items?.length === 0 && (
            <p className="p-3">
              Chưa có sản phẩm cho "<b>{q}</b>"
            </p>
          )}
          {!loading &&
            result.items?.map((p) => (
              <Link
                key={p.id}
                to={`/products/${p.slug}`}
                onClick={close}
                className="flex items-center gap-3 rounded-xl p-2 hover:bg-brand-50"
              >
                <div className="h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-brand-100">
                  {p.image && (
                    <img
                      src={p.image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div>
                  <p className="font-medium">{p.name}</p>
                  <p className="font-bold text-accent">
                    {vnd(p.salePrice ?? p.price)}
                  </p>
                </div>
              </Link>
            ))}
        </div>
      )}
    </div>
  );
}
