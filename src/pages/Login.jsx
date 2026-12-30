import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { z } from "zod";
import AuthCard from "../components/AuthCard";
import GoogleButton from "../components/GoogleButton";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useForm } from "../hooks/useForm";
import { api, errorMessage } from "../lib/api";
import { email } from "../lib/schemas";
import { useAuth } from "../stores/auth";

const schema = z.object({
  email,
  password: z.string().min(1, "Nhập mật khẩu"),
});

export default function Login() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [unverified, setUnverified] = useState("");

  const form = useForm(schema, { email: "", password: "" }, async (values) => {
    try {
      const { data } = await api.post("/auth/login", values);
      useAuth.getState().setSession(data);
      toast.success("Đăng nhập thành công");
      navigate(state?.from ?? "/", { replace: true });
    } catch (err) {
      setUnverified(err.response?.status === 403 ? values.email : "");
      throw err;
    }
  });

  async function resend() {
    try {
      const { data } = await api.post("/auth/resend-verification", {
        email: unverified,
      });
      toast.success(data.message);
    } catch (err) {
      toast.error(errorMessage(err));
    }
  }

  return (
    <AuthCard title="Đăng nhập">
      <form onSubmit={form.handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          {...form.field("email")}
        />
        <Input
          label="Mật khẩu"
          type="password"
          autoComplete="current-password"
          {...form.field("password")}
        />
        <Link
          to="/forgot-password"
          className="block text-right text-sm text-brand-700"
        >
          Quên mật khẩu?
        </Link>
        <Button loading={form.loading} className="w-full">
          Đăng nhập
        </Button>
      </form>
      {unverified && (
        <Button variant="outline" onClick={resend} className="w-full">
          Gửi lại email xác thực
        </Button>
      )}
      <GoogleButton />
      <p className="text-center text-sm">
        Chưa có tài khoản?{" "}
        <Link to="/register" className="font-semibold text-accent">
          Đăng ký
        </Link>
      </p>
    </AuthCard>
  );
}
