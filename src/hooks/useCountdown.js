import { useEffect, useState } from "react";

export function useCountdown(endsAt) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const total = Math.max(0, Math.floor((new Date(endsAt) - now) / 1000));
  const pad = (n) => String(n).padStart(2, "0");
  return {
    days: Math.floor(total / 86400),
    time: `${pad(Math.floor(total / 3600) % 24)}:${pad(Math.floor(total / 60) % 60)}:${pad(total % 60)}`,
  };
}
