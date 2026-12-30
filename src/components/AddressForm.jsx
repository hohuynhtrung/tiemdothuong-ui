import { useState } from "react";
import toast from "react-hot-toast";
import { z } from "zod";
import Button from "./ui/Button";
import Input from "./ui/Input";
import { useForm } from "../hooks/useForm";
import { api } from "../lib/api";

const required = z.string().trim().min(1, "Không được để trống");
const schema = z.object({
  recipient: z.string().trim().min(2, "Tối thiểu 2 ký tự"),
  phone: z.string().regex(/^0\d{9}$/, "Số điện thoại gồm 10 số"),
  province: required,
  district: z.string().trim(),
  ward: required,
  street: z.string().trim().min(3, "Tối thiểu 3 ký tự"),
});
const labels = {
  recipient: "Người nhận",
  phone: "Số điện thoại",
  province: "Tỉnh/Thành phố",
  district: "Quận/Huyện (nếu có)",
  ward: "Phường/Xã",
  street: "Số nhà, đường",
};

export default function AddressForm({ address, onDone, onCancel }) {
  const [isDefault, setDefault] = useState(address?.isDefault ?? false);
  const initial = Object.fromEntries(
    Object.keys(labels).map((k) => [k, address?.[k] ?? ""]),
  );
  const form = useForm(schema, initial, async (values) => {
    const body = { ...values, isDefault };
    const { data } = address
      ? await api.put(`/users/me/addresses/${address.id}`, body)
      : await api.post("/users/me/addresses", body);
    toast.success("Đã lưu địa chỉ");
    onDone(data);
  });

  return (
    <form
      onSubmit={form.handleSubmit}
      noValidate
      className="grid gap-4 rounded-2xl bg-brand-50 p-5 sm:grid-cols-2"
    >
      {Object.entries(labels).map(([name, label]) => (
        <Input key={name} label={label} {...form.field(name)} />
      ))}
      <label className="flex items-center gap-2 text-sm sm:col-span-2">
        <input
          type="checkbox"
          className="accent-accent"
          checked={isDefault}
          onChange={(e) => setDefault(e.target.checked)}
        />
        Đặt làm mặc định
      </label>
      <div className="flex gap-3 sm:col-span-2">
        <Button loading={form.loading}>Lưu</Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Hủy
          </Button>
        )}
      </div>
    </form>
  );
}
