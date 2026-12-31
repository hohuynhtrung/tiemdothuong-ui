import { useState } from "react";
import { useLocation } from "react-router";
import { api } from "../lib/api";
import { run } from "../lib/run";
import { useAuth } from "../stores/auth";
import { useLoginModal } from "../stores/loginModal";
import { useWishlist } from "../stores/wishlist";

export function useLike(productId) {
  const user = useAuth((s) => s.user);
  const liked = useWishlist((s) => s.ids.includes(productId));
  const { pathname, search } = useLocation();
  const [busy, setBusy] = useState(false);

  async function toggle() {
    if (!user) return useLoginModal.getState().show(pathname + search);
    setBusy(true);
    const ok = await run(
      () =>
        liked
          ? api.delete(`/wishlist/${productId}`)
          : api.post("/wishlist", { productId }),
      liked ? "Đã bỏ yêu thích" : "Đã thêm vào yêu thích",
    );
    if (ok) {
      useWishlist.setState(({ ids }) => ({
        ids: liked ? ids.filter((i) => i !== productId) : [...ids, productId],
      }));
    }
    setBusy(false);
  }

  return { liked, busy, toggle };
}
