import { useState } from "react";
import { Link } from "react-router";
import Button from "../ui/Button";
import { useFetch } from "../../hooks/useFetch";
import { vnd } from "../../lib/format";
import { STATUS } from "../../lib/status";

export default function Orders() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const { data, error } = useFetch(
    `/orders?page=${page}${status && `&status=${status}`}`,
  );

  return (
    <div className="space-y-4">
      <select
        value={status}
        onChange={(e) => {
          setStatus(e.target.value);
          setPage(1);
        }}
        className="rounded-xl border border-brand-200 px-3 py-2 text-sm"
      >
        <option value="">Tất cả trạng thái</option>
        {Object.entries(STATUS).map(([k, v]) => (
          <option key={k} value={k}>
            {v}
          </option>
        ))}
      </select>
      {error && <p className="text-accent">{error}</p>}
      {data?.items.length === 0 && <p>Chưa có đơn hàng nào.</p>}
      {data?.items.map((o) => (
        <Link
          key={o.id}
          to={`/orders/${o.code}`}
          className="block rounded-2xl border border-brand-200 p-4 text-sm hover:border-brand-500"
        >
          <p className="flex justify-between font-bold">
            <span>{o.code}</span>
            <span className="text-accent">{STATUS[o.status]}</span>
          </p>
          <p className="text-ink/60">
            {o.items.map((i) => i.productName).join(", ")}
          </p>
          <p>
            {new Date(o.createdAt).toLocaleDateString("vi-VN")},{" "}
            <b>{vnd(o.total)}</b>
          </p>
        </Link>
      ))}
      {data?.pagination.totalPages > 1 && (
        <div className="flex gap-3">
          <Button
            variant="outline"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
          >
            Trước
          </Button>
          <Button
            variant="outline"
            disabled={page >= data.pagination.totalPages}
            onClick={() => setPage(page + 1)}
          >
            Sau
          </Button>
        </div>
      )}
    </div>
  );
}
