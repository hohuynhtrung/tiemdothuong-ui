import toast from "react-hot-toast";
import { z } from "zod";
import AuthCard from "../components/AuthCard";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useForm } from "../hooks/useForm";
import { api } from "../lib/api";
import { email } from "../lib/schemas";

export default function ForgotPassword() {
  const form = useForm(z.object({ email }), { email: "" }, async (values) => {
    const { data } = await api.post("/auth/forgot-password", values);
    toast.success(data.message);
  });

  return (
    <AuthCard
      title="Quên mật khẩu"
      subtitle="Nhập email để nhận liên kết đặt lại mật khẩu."
    >
      <form onSubmit={form.handleSubmit} className="space-y-4" noValidate>
        <Input label="Email" type="email" {...form.field("email")} />
        <Button loading={form.loading} className="w-full">
          Gửi liên kết
        </Button>
      </form>
    </AuthCard>
  );
}
