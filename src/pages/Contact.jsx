import { useState } from "react";
import toast from "react-hot-toast";
import { z } from "zod";
import PageTitle from "../components/PageTitle";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useForm } from "../hooks/useForm";
import { api } from "../lib/api";
import { email } from "../lib/schemas";
import { SHOP } from "../lib/shop";
import { useAuth } from "../stores/auth";

const schema = z.object({
  fullName: z.string().trim().min(2, "Tối thiểu 2 ký tự").max(80),
  email,
  phone: z.string().regex(/^(0\d{9})?$/, "Số điện thoại gồm 10 số"),
  subject: z.string().trim().min(3, "Tối thiểu 3 ký tự").max(120),
  message: z.string().trim().min(10, "Tối thiểu 10 ký tự").max(2000),
});

function ContactForm({ onSent }) {
  const user = useAuth((s) => s.user);
  const initial = {
    fullName: user?.fullName ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    subject: "",
    message: "",
  };
  const form = useForm(schema, initial, async (values) => {
    const { data } = await api.post("/contact", values);
    toast.success(data.message);
    onSent();
  });
  const message = form.field("message");

  return (
    <form
      onSubmit={form.handleSubmit}
      noValidate
      className="grid gap-4 sm:grid-cols-2"
    >
      <Input label="Họ tên" autoComplete="name" {...form.field("fullName")} />
      <Input
        label="Số điện thoại (không bắt buộc)"
        type="tel"
        {...form.field("phone")}
      />
      <div className="sm:col-span-2">
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          {...form.field("email")}
        />
      </div>
      <div className="sm:col-span-2">
        <Input label="Tiêu đề" {...form.field("subject")} />
      </div>
      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-sm font-medium">Nội dung</span>
        <textarea
          name={message.name}
          value={message.value}
          onChange={message.onChange}
          maxLength={2000}
          rows={6}
          className={`w-full rounded-xl border bg-white px-4 py-3 outline-none focus:border-brand-500 ${message.error ? "border-accent" : "border-brand-200"}`}
        />
        {message.error && (
          <span className="text-sm text-accent">{message.error}</span>
        )}
      </label>
      <Button loading={form.loading} className="w-fit">
        Gửi liên hệ
      </Button>
    </form>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(0); // đổi key để xóa trắng form sau khi gửi

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <PageTitle>Liên hệ</PageTitle>
      <div className="grid gap-8 md:grid-cols-[1fr_280px]">
        <ContactForm key={sent} onSent={() => setSent((n) => n + 1)} />
        <aside className="h-fit space-y-3 rounded-3xl bg-brand-50 p-6 text-sm">
          <p>
            <b>Email:</b> {SHOP.email}
          </p>
          <p>
            <b>Điện thoại:</b> {SHOP.phone}
          </p>
          <p>
            <b>Địa chỉ:</b> {SHOP.address}
          </p>
          <p>
            <b>Giờ làm việc:</b> {SHOP.hours}
          </p>
        </aside>
      </div>
    </div>
  );
}
