import { useRef, useState } from "react";
import { ArrowRightIcon } from "../icons";

export default function SlideToConfirm({ label, loading, onConfirm }) {
  const [progress, setProgress] = useState(0); // 0 đến 1
  const [dragging, setDragging] = useState(false);
  const track = useRef(null);
  const startX = useRef(null);
  const value = loading ? 1 : progress;

  // 56 = nút 48px cộng 4px lề mỗi bên
  const ratio = (clientX) =>
    Math.min(
      1,
      Math.max(
        0,
        (clientX - startX.current) / (track.current.clientWidth - 56),
      ),
    );

  function down(e) {
    if (loading || e.button !== 0) return;
    startX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  }

  function move(e) {
    if (startX.current !== null) setProgress(ratio(e.clientX));
  }

  function end(e) {
    if (startX.current === null) return;
    const done = e.type === "pointerup" && ratio(e.clientX) >= 0.9;
    startX.current = null;
    setDragging(false);
    setProgress(0);
    if (done) onConfirm();
  }

  function onKeyDown(e) {
    if ((e.key === "Enter" || e.key === " ") && !loading) {
      e.preventDefault();
      if (!e.repeat) onConfirm();
    }
  }

  const transition = dragging ? "" : "transition-all duration-300";

  return (
    <div
      ref={track}
      className="relative h-14 select-none overflow-hidden rounded-full bg-brand-100"
    >
      <div
        className={`absolute inset-y-0 left-0 bg-brand-200 ${transition}`}
        style={{ width: `calc(3.5rem + ${value} * (100% - 3.5rem))` }}
      />
      <span className="absolute inset-0 grid place-items-center pl-10 text-sm font-semibold text-brand-700">
        {loading ? "Đang đặt hàng..." : label}
      </span>
      <button
        type="button"
        aria-label={`${label}. Nhấn Enter để xác nhận`}
        disabled={loading}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        onKeyDown={onKeyDown}
        className={`absolute top-1 grid h-12 w-12 cursor-grab touch-none place-items-center rounded-full bg-accent text-white shadow-lg active:cursor-grabbing ${transition}`}
        style={{ left: `calc(0.25rem + ${value} * (100% - 3.5rem))` }}
      >
        <ArrowRightIcon />
      </button>
    </div>
  );
}
