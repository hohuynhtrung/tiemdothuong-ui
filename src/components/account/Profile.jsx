import toast from "react-hot-toast";
import { z } from "zod";
import Button from "../ui/Button";
import Input from "../ui/Input";
import { useForm } from "../../hooks/useForm";
import { api } from "../../lib/api";
import { run } from "../../lib/run";
import { useAuth } from "../../stores/auth";

const schema = z.object({
  fullName: z.string().trim().min(2, "Tối thiểu 2 ký tự"),
  phone: z.string().regex(/^(0\d{9})?$/, "Số điện thoại gồm 10 số"),
});

export default function Profile() {
  const user = useAuth((s) => s.user);
  const form = useForm(
    schema,
    { fullName: user.fullName, phone: user.phone ?? "" },
    async (v) => {
      const { data } = await api.patch("/users/me", {
        ...v,
        phone: v.phone || null,
      });
      useAuth.setState({ user: data });
      toast.success("Đã cập nhật");
    },
  );

  async function upload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const body = new FormData();
    body.append("avatar", file);
    await run(async () => {
      const { data } = await api.put("/users/me/avatar", body);
      useAuth.setState({ user: data });
    }, "Đã đổi ảnh đại diện");
    e.target.value = "";
  }

  return (
    <div className="max-w-md space-y-6">
      <div className="flex items-center gap-4">
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt=""
            className="h-20 w-20 rounded-full object-cover"
          />
        ) : (
          <div className="grid h-20 w-20 place-items-center rounded-full bg-brand-100 text-2xl font-bold">
            {user.fullName[0]}
          </div>
        )}
        <label className="cursor-pointer text-sm font-semibold text-accent">
          Đổi ảnh (tối đa 2MB)
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={upload}
            className="sr-only"
          />
        </label>
      </div>
      <form onSubmit={form.handleSubmit} noValidate className="space-y-4">
        <Input label="Họ tên" {...form.field("fullName")} />
        <Input label="Số điện thoại" {...form.field("phone")} />
        <Button loading={form.loading}>Lưu thay đổi</Button>
      </form>
    </div>
  );
}
