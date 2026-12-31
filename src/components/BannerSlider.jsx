import { useEffect, useRef, useState } from "react";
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
const count = slides.length;
const track = [slides[count - 1], ...slides, slides[0]]; // hai đầu là bản sao
const DURATION = 700;
const isClone = (p) => p === 0 || p === count + 1;
const arrow =
  "absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white pb-1 text-2xl text-accent shadow-lg hover:bg-brand-50";

export default function BannerSlider() {
  const [pos, setPos] = useState(1);
  const [animate, setAnimate] = useState(true);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(null);
  const moved = useRef(false);
  const active = (pos - 1 + count) % count;

  function go(step) {
    setAnimate(true);
    setPos((p) => (isClone(p) ? p : p + step)); // đang ở bản sao thì chờ
  }

  // trượt xong tới bản sao thì nhảy về slide thật, không hiệu ứng
  useEffect(() => {
    if (!isClone(pos)) return;
    const id = setTimeout(() => {
      setAnimate(false);
      setPos(pos === 0 ? count : 1);
    }, DURATION);
    return () => clearTimeout(id);
  }, [pos]);

  useEffect(() => {
    if (dragging) return;
    const id = setTimeout(() => go(1), 5000);
    return () => clearTimeout(id);
  }, [pos, dragging]);

  function down(e) {
    if (e.button !== 0 || isClone(pos)) return;
    startX.current = e.clientX;
    moved.current = false;
    setDragging(true);
  }

  function move(e) {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (!moved.current && Math.abs(dx) > 5) {
      moved.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDrag(dx);
  }

  function end() {
    if (startX.current === null) return;
    startX.current = null;
    setAnimate(true);
    if (Math.abs(drag) > 80) go(drag > 0 ? -1 : 1);
    setDrag(0);
    setDragging(false);
  }

  function blockClick(e) {
    if (!moved.current) return;
    e.preventDefault();
    e.stopPropagation();
    moved.current = false;
  }

  return (
    <section className="relative overflow-hidden">
      <div
        className="cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        onPointerLeave={end}
        onClickCapture={blockClick}
        onDragStart={(e) => e.preventDefault()}
      >
        <div
          className="flex motion-reduce:transition-none!"
          style={{
            transform: `translateX(calc(${-pos * 100}% + ${drag}px))`,
            transition:
              animate && !dragging ? `transform ${DURATION}ms ease` : "none",
          }}
        >
          {track.map((s, i) => (
            <div
              key={i}
              inert={i !== pos}
              className={`w-full shrink-0 bg-linear-to-br ${s.bg}`}
            >
              <div className="mx-auto max-w-6xl px-16 py-20 sm:py-28">
                <h2 className="max-w-2xl text-3xl font-extrabold leading-tight sm:text-6xl">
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
      </div>
      <button
        aria-label="Slide trước"
        onClick={() => go(-1)}
        className={`${arrow} left-3`}
      >
        ‹
      </button>
      <button
        aria-label="Slide sau"
        onClick={() => go(1)}
        className={`${arrow} right-3`}
      >
        ›
      </button>
      <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.to}
            aria-label={`Slide ${i + 1}`}
            onClick={() => {
              setAnimate(true);
              setPos(i + 1);
            }}
            className={`h-2 rounded-full transition-all ${i === active ? "w-8 bg-accent" : "w-2 bg-brand-500/40"}`}
          />
        ))}
      </div>
    </section>
  );
}
