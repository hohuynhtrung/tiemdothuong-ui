import { useState } from "react";
import toast from "react-hot-toast";
import { z } from "zod";
import Button from "./ui/Button";
import Input from "./ui/Input";
import SearchSelect from "./ui/SearchSelect";
import { useForm } from "../hooks/useForm";
import { useLocations } from "../hooks/useLocations";
import { api } from "../lib/api";

const schema = z.object({
  recipient: z.string().trim().min(2, "Tối thiểu 2 ký tự"),
  phone: z.string().regex(/^0\d{9}$/, "Số điện thoại gồm 10 số"),
  province: z.string().min(1, "Chọn tỉnh/thành phố"),
  ward: z.string().min(1, "Chọn phường/xã"),
  street: z.string().trim().min(3, "Tối thiểu 3 ký tự"),
});

export default function AddressForm({ address, onDone, onCancel }) {
  const [isDefault, setDefault] = useState(address?.isDefault ?? false);
  const initial = Object.fromEntries(
    Object.keys(schema.shape).map((k) => [k, address?.[k] ?? ""]),
  );

  const form = useForm(schema, initial, async (values) => {
    const validProvince = !provinces.data || province;
    const validWard = !wards || wards.some((w) => w.name === values.ward);
    if (!validProvince || !validWard) {
      return toast.error(
        "Địa chỉ theo địa giới cũ, hãy chọn lại tỉnh và phường/xã",
      );
    }
    const body = { ...values, district: null, isDefault };
    const { data } = address
      ? await api.put(`/users/me/addresses/${address.id}`, body)
      : await api.post("/users/me/addresses", body);
    toast.success("Đã lưu địa chỉ");
    onDone(data);
  });

  const provinces = useLocations("/");
  const province = provinces.data?.find((p) => p.name === form.values.province);
  const detail = useLocations(province ? `/p/${province.code}?depth=2` : null);
  const wards = detail.data?.wards;
  const failed = provinces.error || detail.error;

  const set = (name, value) => form.field(name).onChange({ target: { value } });

  function selectProvince(p) {
    if (p.name === form.values.province) return;
    set("province", p.name);
    set("ward", "");
  }

  return (
    <form
      onSubmit={form.handleSubmit}
      noValidate
      className="grid gap-4 rounded-2xl bg-brand-50 p-5 sm:grid-cols-2"
    >
      <Input
        label="Người nhận"
        autoComplete="name"
        {...form.field("recipient")}
      />
      <Input
        label="Số điện thoại"
        type="tel"
        autoComplete="tel"
        {...form.field("phone")}
      />

      {failed ? (
        <>
          {/* API địa giới lỗi thì vẫn cho nhập tay */}
          <Input label="Tỉnh/Thành phố" {...form.field("province")} />
          <Input label="Phường/Xã" {...form.field("ward")} />
        </>
      ) : (
        <>
          <SearchSelect
            label="Tỉnh/Thành phố"
            placeholder="Chọn hoặc gõ để tìm"
            value={form.values.province}
            options={provinces.data}
            onSelect={selectProvince}
            error={form.field("province").error}
          />
          <SearchSelect
            label="Phường/Xã"
            placeholder={province ? "Chọn hoặc gõ để tìm" : "Chọn tỉnh trước"}
            value={form.values.ward}
            options={wards}
            disabled={!province}
            onSelect={(w) => set("ward", w.name)}
            error={form.field("ward").error}
          />
        </>
      )}

      <div className="sm:col-span-2">
        <Input
          label="Số nhà, tên đường"
          autoComplete="street-address"
          {...form.field("street")}
        />
      </div>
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
