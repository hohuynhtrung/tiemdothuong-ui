import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { z } from "zod";
import AuthCard from "../components/AuthCard";
import GoogleButton from "../components/GoogleButton";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useForm } from "../hooks/useForm";
import { api } from "../lib/api";
import { email, password } from "../lib/schemas";

const schema = z.object({
  fullName: z.string().trim().min(2, "Tối thiểu 2 ký tự").max(80),
  email,
  password,
});

export default function Register() {
  const navigate = useNavigate();
  const form = useForm(
    schema,
    { fullName: "", email: "", password: "" },
    async (values) => {
      const { data } = await api.post("/auth/register", values);
      toast.success(data.message);
      navigate("/login");
    },
  );

  return (
    <AuthCard title="Tạo tài khoản">
      <form onSubmit={form.handleSubmit} className="space-y-4" noValidate>
        <Input label="Họ tên" autoComplete="name" {...form.field("fullName")} />
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          {...form.field("email")}
        />
        <Input
          label="Mật khẩu"
          type="password"
          autoComplete="new-password"
          {...form.field("password")}
        />
        <Button loading={form.loading} className="w-full">
          Đăng ký
        </Button>
      </form>
      <GoogleButton />
      <p className="text-center text-sm">
        Đã có tài khoản?{" "}
        <Link to="/login" className="font-semibold text-accent">
          Đăng nhập
        </Link>
      </p>
    </AuthCard>
  );
}
