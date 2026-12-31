import { Link } from "react-router";
import { timeAgo } from "../lib/time";

export default function NotificationItem({ item, onClick }) {
  return (
    <Link
      to={item.link ?? "/notifications"}
      onClick={onClick}
      className={`block rounded-xl p-3 text-left text-sm hover:bg-brand-100 ${item.readAt ? "" : "bg-brand-50"}`}
    >
      <p className="font-bold">{item.title}</p>
      <p>{item.body}</p>
      <p
        className={`mt-1 text-xs ${item.readAt ? "text-ink/50" : "font-semibold text-accent"}`}
      >
        {timeAgo(item.createdAt)}
      </p>
    </Link>
  );
}
