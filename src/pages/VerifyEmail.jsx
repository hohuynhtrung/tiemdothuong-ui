import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import toast from "react-hot-toast";
import AuthCard from "../components/AuthCard";
import Button from "../components/ui/Button";
import { api, errorMessage } from "../lib/api";

export default function VerifyEmail() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  async function verify() {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/verify-email", {
        token: params.get("token"),
      });
      toast.success(data.message);
      navigate("/login");
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard
      title="Xác thực email"
      subtitle="Bấm nút bên dưới để kích hoạt tài khoản."
    >
      <Button loading={loading} onClick={verify} className="w-full">
        Xác thực
      </Button>
    </AuthCard>
  );
}
