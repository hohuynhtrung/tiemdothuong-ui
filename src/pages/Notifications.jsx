import { Link } from "react-router";
import PageTitle from "../components/PageTitle";
import Button from "../components/ui/Button";
import { useFetch } from "../hooks/useFetch";
import { api } from "../lib/api";
import { run } from "../lib/run";

export default function Notifications() {
  const { data, reload } = useFetch("/notifications?limit=50");

  async function readAll() {
    await run(() => api.patch("/notifications/read-all"), "Đã đánh dấu đã đọc");
    reload();
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <PageTitle>Thông báo</PageTitle>
      {data?.unread > 0 && (
        <Button variant="outline" onClick={readAll}>
          Đọc tất cả ({data.unread})
        </Button>
      )}
      {data?.items.length === 0 && <p>Chưa có thông báo.</p>}
      <ul className="mt-4 space-y-3">
        {data?.items.map((n) => (
          <li key={n.id}>
            <Link
              to={n.link ?? "/notifications"}
              onClick={() =>
                api.patch(`/notifications/${n.id}/read`).catch(() => {})
              }
              className={`block rounded-2xl border border-brand-200 p-4 text-sm ${n.readAt ? "" : "bg-brand-50"}`}
            >
              <p className="font-bold">{n.title}</p>
              <p>{n.body}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
