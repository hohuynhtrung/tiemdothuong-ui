import { useEffect, useState } from "react";
import { Link } from "react-router";

const slides = [
  {
    title: "Đồ thường, mặc",
    mark: "thật thích",
    text: "Những món cơ bản, dễ phối, giá dễ chịu.",
    to: "/products",
    bg: "from-brand-100 to-brand-50",
  },
  {
    title: "Áo cơ bản cho",
    mark: "mỗi ngày",
    text: "Cotton thoáng, form gọn, mặc đâu cũng hợp.",
    to: "/products?category=ao",
    bg: "from-brand-200 to-brand-50",
  },
  {
    title: "Quần mặc",
    mark: "cả tuần",
    text: "Đứng dáng khi đi làm, thoải mái khi đi chơi.",
    to: "/products?category=quan",
    bg: "from-brand-50 to-brand-200",
  },
];

export default function BannerSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearTimeout(id);
  }, [index]);

  return (
    <section className="relative overflow-hidden">
      <div
        className="flex transition-transform duration-700 motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((s, i) => (
          <div
            key={s.to}
            inert={i !== index}
            className={`w-full shrink-0 bg-linear-to-br ${s.bg}`}
          >
            <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
              <h2 className="max-w-2xl text-4xl font-extrabold leading-tight sm:text-6xl">
                {s.title} <span className="accent-line">{s.mark}</span>
              </h2>
              <p className="mt-6 max-w-md text-ink/70">{s.text}</p>
              <Link
                to={s.to}
                className="mt-8 inline-block rounded-full bg-accent px-8 py-4 font-semibold text-white hover:bg-accent-dark"
              >
                Mua ngay
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.to}
            aria-label={`Slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-accent" : "w-2 bg-brand-500/40"}`}
          />
        ))}
      </div>
    </section>
  );
}
