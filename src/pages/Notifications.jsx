import { useEffect } from "react";
import { Link } from "react-router";
import PageTitle from "../components/PageTitle";
import { useFetch } from "../hooks/useFetch";
import { api } from "../lib/api";

export default function Notifications() {
  const { data, error } = useFetch("/notifications?limit=50");

  useEffect(() => {
    if (data?.unread > 0) api.patch("/notifications/read-all").catch(() => {});
  }, [data]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <PageTitle>Thông báo</PageTitle>
      {error && <p className="text-accent">{error}</p>}
      {data?.items.length === 0 && <p>Chưa có thông báo.</p>}
      <ul className="space-y-3">
        {data?.items.map((n) => (
          <li key={n.id}>
            <Link
              to={n.link ?? "/notifications"}
              className={`block rounded-2xl border p-4 text-sm ${n.readAt ? "border-brand-200" : "border-brand-500 bg-brand-50"}`}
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
