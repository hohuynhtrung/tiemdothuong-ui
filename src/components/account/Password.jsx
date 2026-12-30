import { useState } from "react";
import toast from "react-hot-toast";
import { z } from "zod";
import Button from "../ui/Button";
import Input from "../ui/Input";
import { useForm } from "../../hooks/useForm";
import { api } from "../../lib/api";
import { password } from "../../lib/schemas";
import { useAuth } from "../../stores/auth";

const schema = z.object({
  currentPassword: z.string().min(1, "Nhập mật khẩu hiện tại"),
  newPassword: password,
});

function PasswordForm({ onDone }) {
  const form = useForm(
    schema,
    { currentPassword: "", newPassword: "" },
    async (values) => {
      const { data } = await api.put("/users/me/password", values);
      useAuth.getState().setSession(data);
      toast.success("Đã đổi mật khẩu");
      onDone();
    },
  );
  return (
    <form
      onSubmit={form.handleSubmit}
      noValidate
      className="max-w-md space-y-4"
    >
      <Input
        label="Mật khẩu hiện tại"
        type="password"
        {...form.field("currentPassword")}
      />
      <Input
        label="Mật khẩu mới"
        type="password"
        {...form.field("newPassword")}
      />
      <Button loading={form.loading}>Đổi mật khẩu</Button>
    </form>
  );
}

export default function Password() {
  const user = useAuth((s) => s.user);
  const [version, setVersion] = useState(0);
  if (!user.hasPassword)
    return (
      <p>
        Tài khoản Google: đăng xuất rồi dùng "Quên mật khẩu" để tạo mật khẩu.
      </p>
    );
  return <PasswordForm key={version} onDone={() => setVersion(version + 1)} />;
}
