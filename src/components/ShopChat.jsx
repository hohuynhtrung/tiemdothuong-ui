import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { ChatIcon, CloseIcon } from "./icons";
import { api } from "../lib/api";
import { createSocket } from "../lib/socket";
import { useAuth } from "../stores/auth";
import { useLoginModal } from "../stores/loginModal";
import { useCounts } from "../stores/counts";

function Chat({ userId }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const socketRef = useRef(null);
  const end = useRef(null);
  const unread = messages.filter((m) => m.fromAdmin && !m.readAt).length;

  useEffect(() => {
    if (!userId) return;
    const { socket, close } = createSocket();
    socketRef.current = socket;
    // nối lại thì tải lịch sử để không sót tin
    socket.on("connect", () =>
      api
        .get("/chat/messages")
        .then(({ data }) => setMessages(data))
        .catch(() => {}),
    );
    socket.on("chat:message", (m) =>
      setMessages((list) =>
        list.some((x) => x.id === m.id) ? list : [...list, m],
      ),
    );
    socket.on("notification:new", ({ body }) => {
      toast.success(body, { duration: 6000 });
      useCounts.getState().bump();
    });
    socket.connect();
    return close;
  }, [userId]);

  useEffect(() => {
    if (!open || !unread) return;
    api
      .patch("/chat/read")
      .then(() =>
        setMessages((list) =>
          list.map((m) => ({
            ...m,
            readAt: m.readAt ?? new Date().toISOString(),
          })),
        ),
      )
      .catch(() => {});
  }, [open, unread]);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, open]);

  function toggle() {
    if (!userId) return useLoginModal.getState().show(window.location.pathname);
    setOpen(!open);
  }

  function send(e) {
    e.preventDefault();
    const body = text.trim();
    if (!body || sending) return;
    setSending(true);
    socketRef.current.timeout(8000).emit("chat:send", { body }, (err, res) => {
      setSending(false);
      if (err || res.error)
        return toast.error(res?.error ?? "Mất kết nối, thử lại sau");
      setText("");
    });
  }

  return (
    <div
      className={`fixed bottom-[calc(9.75rem+env(safe-area-inset-bottom))] right-4 lg:bottom-20 ${open ? "z-35" : "z-20"}`}
    >
      {open && (
        <div className="mb-3 flex h-96 max-h-[50vh] w-[calc(100vw-2rem)] max-w-sm flex-col rounded-3xl border border-brand-200 bg-white shadow-2xl">
          <p className="border-b border-brand-100 p-4 font-bold">
            Chat với shop
          </p>
          <div className="flex-1 space-y-2 overflow-y-auto p-4 text-sm">
            {!messages.length && (
              <p className="rounded-2xl bg-brand-50 p-3">
                Shop có thể giúp gì cho bạn?
              </p>
            )}
            {messages.map((m) => (
              <p
                key={m.id}
                className={`w-fit max-w-[80%] whitespace-pre-wrap wrap-break-word rounded-2xl p-3 ${m.fromAdmin ? "bg-brand-50" : "ml-auto bg-brand-500 text-white"}`}
              >
                {m.body}
              </p>
            ))}
            <div ref={end} />
          </div>
          <form
            onSubmit={send}
            className="flex gap-2 border-t border-brand-100 p-3"
          >
            <input
              value={text}
              maxLength={1000}
              onChange={(e) => setText(e.target.value)}
              placeholder="Nhập tin nhắn"
              className="min-w-0 flex-1 rounded-full border border-brand-200 px-4 text-sm"
            />
            <button
              disabled={sending}
              className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              Gửi
            </button>
          </form>
        </div>
      )}
      <button
        onClick={toggle}
        aria-label={open ? "Đóng chat" : "Chat với shop"}
        title="Chat với shop"
        className="relative ml-auto grid h-14 w-14 place-items-center rounded-full bg-brand-500 text-white shadow-lg hover:scale-105"
      >
        {open ? <CloseIcon size={22} /> : <ChatIcon />}
        {!open && unread > 0 && (
          <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-accent px-1 text-xs font-bold leading-5">
            {unread}
          </span>
        )}
      </button>
    </div>
  );
}

export default function ShopChat() {
  const userId = useAuth((s) => s.user?.id);
  return <Chat key={userId ?? "guest"} userId={userId} />;
}
