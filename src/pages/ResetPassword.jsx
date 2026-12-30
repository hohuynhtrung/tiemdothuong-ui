import { useNavigate, useSearchParams } from "react-router";
import toast from "react-hot-toast";
import { z } from "zod";
import AuthCard from "../components/AuthCard";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useForm } from "../hooks/useForm";
import { api } from "../lib/api";
import { password } from "../lib/schemas";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const form = useForm(
    z.object({ password }),
    { password: "" },
    async (values) => {
      const { data } = await api.post("/auth/reset-password", {
        ...values,
        token: params.get("token"),
      });
      toast.success(data.message);
      navigate("/login");
    },
  );

  return (
    <AuthCard title="Mật khẩu mới">
      <form onSubmit={form.handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Mật khẩu mới"
          type="password"
          autoComplete="new-password"
          {...form.field("password")}
        />
        <Button loading={form.loading} className="w-full">
          Đặt lại mật khẩu
        </Button>
      </form>
    </AuthCard>
  );
}
