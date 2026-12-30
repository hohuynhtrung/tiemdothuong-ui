import { useEffect, useRef } from "react";

export function useClickOutside(onOutside) {
  const ref = useRef(null);
  useEffect(() => {
    const handle = (e) => {
      if (!ref.current?.contains(e.target)) onOutside();
    };
    document.addEventListener("pointerdown", handle);
    return () => document.removeEventListener("pointerdown", handle);
  }, [onOutside]);
  return ref;
}
