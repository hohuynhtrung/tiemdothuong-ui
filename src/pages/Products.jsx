import { useState } from "react";
import { useSearchParams } from "react-router";
import ProductGrid from "../components/ProductGrid";
import Button from "../components/ui/Button";
import { useFetch } from "../hooks/useFetch";

const field =
  "w-full rounded-xl border border-brand-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500";

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [showFilter, setShowFilter] = useState(false);
  const query = new URLSearchParams(params);
  query.set("limit", "12");

  const { data, error, loading } = useFetch(`/products?${query}`);
  const { data: categories } = useFetch("/categories");
  const { data: brands } = useFetch("/brands");

  const selectedBrands = params.get("brand")?.split(",") ?? [];
  const page = Number(params.get("page") ?? 1);

  function update(changes) {
    const next = new URLSearchParams(params);
    if (!("page" in changes)) next.delete("page");
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    setParams(next);
  }

  const toggleBrand = (slug) => {
    const list = selectedBrands.includes(slug)
      ? selectedBrands.filter((s) => s !== slug)
      : [...selectedBrands, slug];
    update({ brand: list.join(",") });
  };

  function submit(e, keys) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    update(Object.fromEntries(keys.map((k) => [k, form.get(k).trim()])));
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">
        <span className="accent-line">Sản phẩm</span>
      </h1>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <form
          key={params.get("q")}
          onSubmit={(e) => submit(e, ["q"])}
          className="flex flex-1 gap-2"
        >
          <input
            name="q"
            defaultValue={params.get("q") ?? ""}
            placeholder="Tìm sản phẩm"
            className={field}
          />
          <Button>Tìm</Button>
        </form>
        <select
          aria-label="Sắp xếp"
          value={params.get("sort") ?? "newest"}
          onChange={(e) => update({ sort: e.target.value })}
          className={`${field} sm:w-48`}
        >
          <option value="newest">Mới nhất</option>
          <option value="best_selling">Bán chạy</option>
          <option value="price_asc">Giá thấp đến cao</option>
          <option value="price_desc">Giá cao đến thấp</option>
          <option value="rating">Đánh giá cao</option>
        </select>
        <Button
          variant="outline"
          className="md:hidden"
          onClick={() => setShowFilter((v) => !v)}
        >
          {showFilter ? "Ẩn bộ lọc" : "Bộ lọc"}
        </Button>
      </div>

      <div className="mt-8 gap-8 md:grid md:grid-cols-[220px_1fr]">
        <aside
          className={`${showFilter ? "block" : "hidden"} mb-8 space-y-6 md:block`}
        >
          <label className="block">
            <span className="mb-2 block text-sm font-bold">Danh mục</span>
            <select
              value={params.get("category") ?? ""}
              onChange={(e) => update({ category: e.target.value })}
              className={field}
            >
              <option value="">Tất cả</option>
              {categories?.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>

          <fieldset>
            <legend className="mb-2 text-sm font-bold">Thương hiệu</legend>
            {brands?.map((b) => (
              <label
                key={b.id}
                className="flex items-center gap-2 py-1 text-sm"
              >
                <input
                  type="checkbox"
                  className="accent-accent"
                  checked={selectedBrands.includes(b.slug)}
                  onChange={() => toggleBrand(b.slug)}
                />
                {b.name}
              </label>
            ))}
          </fieldset>

          <form
            key={`${params.get("minPrice")}-${params.get("maxPrice")}`}
            onSubmit={(e) => submit(e, ["minPrice", "maxPrice"])}
            className="space-y-2"
          >
            <p className="text-sm font-bold">Khoảng giá</p>
            <input
              name="minPrice"
              type="number"
              min="0"
              placeholder="Từ"
              defaultValue={params.get("minPrice") ?? ""}
              className={field}
            />
            <input
              name="maxPrice"
              type="number"
              min="0"
              placeholder="Đến"
              defaultValue={params.get("maxPrice") ?? ""}
              className={field}
            />
            <Button variant="outline" className="w-full py-2!">
              Áp dụng
            </Button>
          </form>

          <label className="block">
            <span className="mb-2 block text-sm font-bold">Đánh giá</span>
            <select
              value={params.get("rating") ?? ""}
              onChange={(e) => update({ rating: e.target.value })}
              className={field}
            >
              <option value="">Tất cả</option>
              <option value="4">Từ 4/5</option>
              <option value="3">Từ 3/5</option>
            </select>
          </label>

          <button
            onClick={() => setParams({})}
            className="text-sm font-semibold text-accent"
          >
            Xóa bộ lọc
          </button>
        </aside>

        <section className={loading ? "opacity-50" : ""}>
          {error && <p className="text-accent">{error}</p>}
          {!data && !error && <p className="text-brand-700">Đang tải...</p>}
          {data && !error && (
            <>
              <p className="mb-4 text-sm text-ink/60">
                {data.pagination.total} sản phẩm
              </p>
              <ProductGrid
                items={data.items}
                className="grid-cols-2 lg:grid-cols-3"
              />
              {!data.items.length && (
                <p className="py-16 text-center">
                  Không tìm thấy sản phẩm phù hợp.
                </p>
              )}
              {data.pagination.totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-4">
                  <Button
                    variant="outline"
                    disabled={page <= 1}
                    onClick={() => update({ page: String(page - 1) })}
                  >
                    Trước
                  </Button>
                  <span className="text-sm">
                    {page} / {data.pagination.totalPages}
                  </span>
                  <Button
                    variant="outline"
                    disabled={page >= data.pagination.totalPages}
                    onClick={() => update({ page: String(page + 1) })}
                  >
                    Sau
                  </Button>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
