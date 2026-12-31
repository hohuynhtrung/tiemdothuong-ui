import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { api, errorMessage } from "../lib/api";
import { AiIcon, CloseIcon } from "./icons";
import toast from "react-hot-toast";
import { vnd } from "../lib/format";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const end = useRef(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, loading, open]);

  async function send(e) {
    e.preventDefault();
    const content = text.trim();
    if (!content || loading) return;
    const next = [...messages, { role: "user", content }];
    setMessages(next);
    setText("");
    setLoading(true);
    try {
      const history = next
        .slice(-9)
        .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }));
      const { data } = await api.post("/ai/chat", { messages: history });
      setMessages([
        ...next,
        { role: "assistant", content: data.reply, products: data.products },
      ]);
    } catch (err) {
      toast.error(errorMessage(err));
      setMessages(messages);
      setText(content);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-4 z-30 lg:bottom-4">
      {open && (
        <div className="mb-3 flex h-112 max-h-[70vh] w-[calc(100vw-2rem)] max-w-sm flex-col rounded-3xl border border-brand-200 bg-white shadow-2xl">
          <p className="border-b border-brand-100 p-4 font-bold">
            Trợ lý mua sắm
          </p>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            <p className="rounded-2xl bg-brand-50 p-3">
              Bạn cần tìm đồ gì? Cho mình biết dịp mặc và ngân sách nhé.
            </p>
            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  m.role === "user"
                    ? "ml-8 rounded-2xl bg-brand-500 p-3 text-white"
                    : "rounded-2xl bg-brand-50 p-3"
                }
              >
                <p className="whitespace-pre-line">{m.content}</p>
                {m.products?.map((p) => (
                  <Link
                    key={p.id}
                    to={`/products/${p.slug}`}
                    className="mt-2 block rounded-xl bg-white p-3"
                  >
                    <b>{p.name}</b>{" "}
                    <span className="font-bold text-accent">
                      {vnd(p.price)}
                    </span>
                    <span className="block text-ink/60">{p.reason}</span>
                  </Link>
                ))}
              </div>
            ))}
            {loading && <p className="text-ink/60">Đang tìm...</p>}
            <div ref={end} />
          </div>
          <form
            onSubmit={send}
            className="flex gap-2 border-t border-brand-100 p-3"
          >
            <input
              value={text}
              maxLength={500}
              onChange={(e) => setText(e.target.value)}
              placeholder="Nhập nhu cầu"
              className="min-w-0 flex-1 rounded-full border border-brand-200 px-4 text-sm"
            />
            <button
              disabled={loading}
              className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              Gửi
            </button>
          </form>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Đóng trợ lý mua sắm" : "Tư vấn AI"}
        aria-expanded={open}
        title="Tư vấn AI"
        className="ml-auto grid h-14 w-14 place-items-center rounded-full bg-accent text-white shadow-lg transition hover:scale-105 hover:bg-accent-dark"
      >
        {open ? <CloseIcon size={22} /> : <AiIcon size={28} />}
      </button>
    </div>
  );
}
