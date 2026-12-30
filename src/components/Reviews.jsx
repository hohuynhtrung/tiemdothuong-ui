import { useState } from "react";
import Button from "./ui/Button";
import { useFetch } from "../hooks/useFetch";

export default function Reviews({ slug }) {
  const [page, setPage] = useState(1);
  const { data, error } = useFetch(
    `/products/${slug}/reviews?page=${page}&limit=5`,
  );

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-extrabold">
        <span className="accent-line">Đánh giá</span>
      </h2>
      {error && <p className="mt-6 text-accent">{error}</p>}
      {data?.items.length === 0 && (
        <p className="mt-6 text-ink/70">Chưa có đánh giá nào.</p>
      )}
      <ul className="mt-6 divide-y divide-brand-100">
        {data?.items.map((r) => (
          <li key={r.id} className="py-4">
            <p className="font-semibold">{r.user.fullName}</p>
            <p className="text-accent" aria-label={`${r.rating} trên 5`}>
              {"★".repeat(r.rating)}
              <span className="text-brand-200">{"★".repeat(5 - r.rating)}</span>
            </p>
            {r.comment && <p className="mt-1 text-sm">{r.comment}</p>}
            <p className="mt-1 text-xs text-ink/50">
              {new Date(r.createdAt).toLocaleDateString("vi-VN")}
            </p>
          </li>
        ))}
      </ul>
      {data?.pagination.totalPages > 1 && (
        <div className="mt-4 flex gap-3">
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
    </section>
  );
}
