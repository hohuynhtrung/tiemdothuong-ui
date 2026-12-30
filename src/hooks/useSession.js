import { useEffect } from "react";
import { refreshSession } from "../lib/api";
import { useAuth } from "../stores/auth";

export function useSession() {
  const ready = useAuth((s) => s.ready);
  useEffect(() => {
    if (!useAuth.getState().ready) refreshSession().catch(() => {});
  }, []);
  return ready;
}
