import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import Badge from "../Badge";
import NotificationItem from "../NotificationItem";
import { useClickOutside } from "../../hooks/useClickOutside";
import { useFetch } from "../../hooks/useFetch";
import { api } from "../../lib/api";
import { useAuth } from "../../stores/auth";
import { useCounts } from "../../stores/counts";
import { useLoginModal } from "../../stores/loginModal";
import { BellIcon } from "../icons";
import { navClass } from "./navStyle";

function Panel({ close, bottom }) {
  const { data, error } = useFetch("/notifications?limit=5");

  // mở menu là đã xem, số trên nút sẽ mất
  useEffect(() => {
    if (data?.unread > 0) api.patch("/notifications/read-all").catch(() => {});
  }, [data]);

  const position = bottom
    ? "fixed inset-x-2 bottom-[calc(4rem+env(safe-area-inset-bottom))]"
    : "absolute right-0 top-full mt-4 w-80";

  return (
    <div
      className={`${position} z-30 rounded-2xl border border-brand-200 bg-white p-2 font-normal text-ink shadow-xl`}
    >
      <div className="max-h-[50vh] space-y-1 overflow-y-auto">
        {error && <p className="p-3 text-sm text-accent">{error}</p>}
        {!data && !error && (
          <p className="p-3 text-sm text-brand-700">Đang tải...</p>
        )}
        {data?.items.length === 0 && (
          <p className="p-3 text-sm">Chưa có thông báo.</p>
        )}
        {data?.items.map((n) => (
          <NotificationItem key={n.id} item={n} onClick={close} />
        ))}
      </div>
      <Link
        to="/notifications"
        onClick={close}
        className="mt-2 block border-t border-brand-100 pt-3 pb-1 text-center text-sm font-semibold text-accent"
      >
        Xem tất cả
      </Link>
    </div>
  );
}

export default function NotificationMenu({ bottom }) {
  const user = useAuth((s) => s.user);
  const unread = useCounts((s) => s.unread);
  const [openAt, setOpenAt] = useState(null);
  const { key, pathname } = useLocation();
  const open = openAt === key;
  const close = useCallback(() => setOpenAt(null), []);
  const ref = useClickOutside(close);

  function toggle() {
    if (!user) return useLoginModal.getState().show("/notifications");
    setOpenAt(open ? null : key);
  }

  const active = open || pathname === "/notifications";

  return (
    <div ref={ref} className={bottom ? "flex flex-1" : "relative"}>
      <button
        onClick={toggle}
        title="Thông báo"
        aria-label={unread ? `Thông báo (${unread} chưa đọc)` : "Thông báo"}
        aria-expanded={open}
        className={navClass(active, bottom)}
      >
        <span className="relative cursor-pointer">
          <BellIcon />
          <Badge count={unread} />
        </span>
        {bottom && <span>Thông báo</span>}
      </button>
      {open && <Panel close={close} bottom={bottom} />}
    </div>
  );
}
