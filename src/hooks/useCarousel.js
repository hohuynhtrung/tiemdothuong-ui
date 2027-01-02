import { useEffect, useRef, useState } from "react";

const DURATION = 500;

export function useCarousel(count) {
  const loop = count > 1;
  const [pos, setPos] = useState(loop ? 1 : 0);
  const [animate, setAnimate] = useState(true);
  const [drag, setDrag] = useState(0);
  const startX = useRef(null);
  const isClone = loop && (pos === 0 || pos === count + 1);

  useEffect(() => {
    if (!isClone) return;
    const id = setTimeout(() => {
      setAnimate(false);
      setPos(pos === 0 ? count : 1);
    }, DURATION);
    return () => clearTimeout(id);
  }, [isClone, pos, count]);

  function go(step) {
    if (!loop || isClone) return;
    setAnimate(true);
    setPos(pos + step);
  }

  function end() {
    if (startX.current === null) return;
    startX.current = null;
    setAnimate(true);
    if (Math.abs(drag) > 60) go(drag > 0 ? -1 : 1);
    setDrag(0);
  }

  return {
    active: loop ? (pos - 1 + count) % count : 0,
    go,
    goTo: (i) => {
      setAnimate(true);
      setPos(loop ? i + 1 : i);
    },
    style: {
      transform: `translateX(calc(${-pos * 100}% + ${drag}px))`,
      transition: animate && !drag ? `transform ${DURATION}ms ease` : "none",
    },
    handlers: {
      onPointerDown: (e) => {
        if (!loop || isClone || e.button !== 0) return;
        startX.current = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      onPointerMove: (e) => {
        if (startX.current !== null) setDrag(e.clientX - startX.current);
      },
      onPointerUp: end,
      onPointerCancel: end,
    },
  };
}
