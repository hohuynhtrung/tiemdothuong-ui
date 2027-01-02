import { useCarousel } from "../hooks/useCarousel";

const VISIBLE = 5;
const arrow =
  "absolute top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white pb-1 text-2xl text-accent shadow-lg";

export default function ProductGallery({ images, name }) {
  const count = images.length;
  const { active, go, goTo, style, handlers } = useCarousel(count);
  const track = count > 1 ? [images[count - 1], ...images, images[0]] : images;
  const start = Math.max(0, Math.min(active - 3, count - VISIBLE));
  const hidden = count - start - VISIBLE;

  if (!count) {
    return (
      <div className="grid aspect-4/5 place-items-center rounded-3xl bg-brand-50 p-8 text-center text-xl font-bold text-brand-700">
        {name}
      </div>
    );
  }

  return (
    <div className="min-w-0">
      <div className="relative overflow-hidden rounded-3xl bg-brand-50">
        <div
          {...handlers}
          className="cursor-grab touch-pan-y select-none active:cursor-grabbing"
        >
          <div className="flex" style={style}>
            {track.map((img, i) => (
              <img
                key={i}
                src={img.url}
                alt={name}
                draggable={false}
                className="aspect-4/5 w-full shrink-0 object-cover"
              />
            ))}
          </div>
        </div>
        {count > 1 && (
          <>
            <button
              aria-label="Ảnh trước"
              onClick={() => go(-1)}
              className={`${arrow} left-3`}
            >
              ‹
            </button>
            <button
              aria-label="Ảnh sau"
              onClick={() => go(1)}
              className={`${arrow} right-3`}
            >
              ›
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2">
          {images.slice(start, start + VISIBLE).map((img, i) => {
            const index = start + i;
            const more = i === VISIBLE - 1 && hidden > 0;
            return (
              <button
                key={img.id}
                aria-label={more ? `Còn ${hidden} ảnh nữa` : `Ảnh ${index + 1}`}
                onClick={() => goTo(index)}
                className={`relative aspect-4/5 overflow-hidden rounded-xl border-2 ${index === active ? "border-accent" : "border-transparent"}`}
              >
                <img
                  src={img.url}
                  alt=""
                  className="h-full w-full object-cover"
                />
                {more && (
                  <span className="absolute inset-0 grid place-items-center bg-ink/60 text-lg font-bold text-white">
                    +{hidden}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
