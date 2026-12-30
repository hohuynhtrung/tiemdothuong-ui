import { useSearchParams } from "react-router";
import { Link } from "react-router";
import PageTitle from "../components/PageTitle";
import Button from "../components/ui/Button";
import { useFetch } from "../hooks/useFetch";
import { vnd } from "../lib/format";
import { STATUS } from "../lib/status";

const tabs = [["", "Tất cả"], ...Object.entries(STATUS)];

export default function Orders() {
  const [params, setParams] = useSearchParams();
  const status = Object.hasOwn(STATUS, params.get("status"))
    ? params.get("status")
    : "";
  const page = Math.max(1, Number(params.get("page")) || 1);
  const { data, error, loading } = useFetch(
    `/orders?page=${page}${status && `&status=${status}`}`,
  );

  const goTo = (nextStatus, nextPage = 1) =>
    setParams({
      ...(nextStatus && { status: nextStatus }),
      ...(nextPage > 1 && { page: String(nextPage) }),
    });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <PageTitle>Đơn hàng của tôi</PageTitle>
      <div
        role="tablist"
        className="mb-6 flex overflow-x-auto border-b border-brand-100"
      >
        {tabs.map(([key, label]) => (
          <button
            key={key}
            role="tab"
            aria-selected={key === status}
            onClick={() => goTo(key)}
            className={`flex-1 shrink-0 whitespace-nowrap border-b-4 px-4 py-3 text-sm font-semibold ${
              key === status
                ? "border-accent text-accent"
                : "border-transparent hover:text-brand-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading && (
        <p className="py-10 text-center text-brand-700">Đang tải...</p>
      )}
      {error && <p className="text-accent">{error}</p>}
      {!loading && !error && (
        <div className="space-y-4">
          {data.items.length === 0 && (
            <p className="py-10 text-center">Chưa có đơn hàng nào.</p>
          )}
          {data.items.map((o) => (
            <Link
              key={o.id}
              to={`/orders/${o.code}`}
              className="block rounded-2xl border border-brand-200 p-4 text-sm hover:border-brand-500"
            >
              <p className="flex justify-between border-b border-brand-100 pb-2 font-bold">
                <span>{o.code}</span>
                <span className="text-accent">{STATUS[o.status]}</span>
              </p>
              {o.items.map((i) => (
                <div key={i.id} className="flex items-center gap-3 py-2">
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-brand-50">
                    {i.imageUrl && (
                      <img
                        src={i.imageUrl}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{i.productName}</p>
                    <p className="text-ink/60">
                      {i.color}, {i.size} x{i.quantity}
                    </p>
                  </div>
                  <p>{vnd(i.price * i.quantity)}</p>
                </div>
              ))}
              <p className="flex justify-between border-t border-brand-100 pt-2">
                <span className="text-ink/60">
                  {new Date(o.createdAt).toLocaleDateString("vi-VN")}
                </span>
                <span>
                  Tổng: <b className="text-base">{vnd(o.total)}</b>
                </span>
              </p>
            </Link>
          ))}
          {data.pagination.totalPages > 1 && (
            <div className="flex justify-center gap-3">
              <Button
                variant="outline"
                disabled={page <= 1}
                onClick={() => goTo(status, page - 1)}
              >
                Trước
              </Button>
              <Button
                variant="outline"
                disabled={page >= data.pagination.totalPages}
                onClick={() => goTo(status, page + 1)}
              >
                Sau
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
