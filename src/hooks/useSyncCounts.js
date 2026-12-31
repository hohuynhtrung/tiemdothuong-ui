import { useEffect } from "react";
import { api } from "../lib/api";
import { useAuth } from "../stores/auth";
import { useCounts } from "../stores/counts";
import { useWishlist } from "../stores/wishlist";

export function useSyncCounts() {
  const userId = useAuth((s) => s.user?.id);
  const version = useCounts((s) => s.version);

  useEffect(() => {
    if (!userId) {
      useCounts.setState({ cart: 0, wishlist: 0, unread: 0 });
      useWishlist.setState({ ids: [] });
      return;
    }
    let active = true;
    api
      .get("/users/me/counts")
      .then(({ data }) => active && useCounts.setState(data))
      .catch(() => {});
    api
      .get("/wishlist")
      .then(
        ({ data }) =>
          active && useWishlist.setState({ ids: data.map((i) => i.productId) }),
      )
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
