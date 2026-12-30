import { Link } from "react-router";

export default function Home() {
  return (
    <section className="bg-brand-50">
      <div className="mx-auto max-w-6xl px-4 py-24">
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight sm:text-6xl">
          Đồ thường, mặc <span className="accent-line">thật thích</span>
        </h1>
        <p className="mt-6 max-w-md text-ink/70">
          Những món cơ bản, dễ phối, giá dễ chịu.
        </p>
        <Link
          to="/products"
          className="mt-8 inline-block rounded-full bg-accent px-8 py-4 font-semibold text-white hover:bg-accent-dark"
        >
          Mua ngay
        </Link>
      </div>
    </section>
  );
}
