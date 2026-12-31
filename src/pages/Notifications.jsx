import { useEffect } from "react";
import NotificationItem from "../components/NotificationItem";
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
      <div className="space-y-2">
        {data?.items.map((n) => (
          <NotificationItem key={n.id} item={n} />
        ))}
      </div>
    </div>
  );
}
