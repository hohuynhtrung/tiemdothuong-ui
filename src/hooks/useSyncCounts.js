import { useEffect } from "react";
import { api } from "../lib/api";
import { useAuth } from "../stores/auth";
import { useCounts } from "../stores/counts";

export function useSyncCounts() {
  const userId = useAuth((s) => s.user?.id);
  const version = useCounts((s) => s.version);

  useEffect(() => {
    if (!userId) return useCounts.setState({ cart: 0, wishlist: 0, unread: 0 });
    let active = true;
    api
      .get("/users/me/counts")
      .then(({ data }) => active && useCounts.setState(data))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [userId, version]);

  useEffect(() => {
    if (!userId) return;
    const id = setInterval(() => useCounts.getState().bump(), 60_000);
    return () => clearInterval(id);
  }, [userId]);
}
