import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { api, errorMessage } from "../lib/api";
import { useAuth } from "../stores/auth";

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

export default function GoogleButton() {
  const ref = useRef(null);
  const navigate = useNavigate();
  const { state } = useLocation();

  useEffect(() => {
    if (!clientId) return;
    const render = () => {
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async ({ credential }) => {
          try {
            const { data } = await api.post("/auth/google", { credential });
            useAuth.getState().setSession(data);
            toast.success("Đăng nhập thành công");
            navigate(state?.from ?? "/", { replace: true });
          } catch (err) {
            toast.error(errorMessage(err));
          }
        },
      });
      window.google.accounts.id.renderButton(ref.current, {
        width: 300,
        shape: "pill",
      });
    };

    if (window.google) return render();
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.onload = render;
    document.head.appendChild(script);
    return () => {
      script.onload = null;
    };
  }, [navigate, state]);

  return clientId ? <div ref={ref} className="flex justify-center" /> : null;
}
