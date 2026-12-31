import { useEffect, useState } from "react";

const BASE = "https://provinces.open-api.vn/api/v2";
const cache = new Map();

function load(path) {
  if (!cache.has(path)) {
    const request = fetch(BASE + path)
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .catch((err) => {
        cache.delete(path); // lỗi thì lần sau tải lại
        throw err;
      });
    cache.set(path, request);
  }
  return cache.get(path);
}

export function useLocations(path) {
  const [state, setState] = useState({ path: null });

  useEffect(() => {
    if (!path) return;
    let active = true;
    load(path)
      .then((data) => active && setState({ path, data }))
      .catch(() => active && setState({ path, error: true }));
    return () => {
      active = false;
    };
  }, [path]);

  return path && state.path === path ? state : {};
}
