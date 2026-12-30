import { useState } from "react";
import AddressForm from "../AddressForm";
import Button from "../ui/Button";
import { useFetch } from "../../hooks/useFetch";
import { api } from "../../lib/api";
import { run } from "../../lib/run";

export default function Addresses() {
  const { data, reload } = useFetch("/users/me/addresses");
  const [editing, setEditing] = useState(null); // null: đóng, {}: thêm mới

  async function remove(id) {
    if (!window.confirm("Xóa địa chỉ này?")) return;
    await run(() => api.delete(`/users/me/addresses/${id}`), "Đã xóa địa chỉ");
    setEditing(null);
    reload();
  }

  return (
    <div className="space-y-4">
      {data?.map((a) => (
        <div
          key={a.id}
          className="rounded-2xl border border-brand-200 p-4 text-sm"
        >
          <p>
            <b>{a.recipient}</b>, {a.phone}{" "}
            {a.isDefault && <span className="text-accent">(Mặc định)</span>}
          </p>
          <p>
            {[a.street, a.ward, a.district, a.province]
              .filter(Boolean)
              .join(", ")}
          </p>
          <div className="mt-2 flex gap-4 font-semibold">
            <button onClick={() => setEditing(a)} className="text-brand-700">
              Sửa
            </button>
            <button onClick={() => remove(a.id)} className="text-accent">
              Xóa
            </button>
          </div>
        </div>
      ))}
      {editing ? (
        <AddressForm
          key={editing.id ?? "new"}
          address={editing.id ? editing : undefined}
          onDone={() => {
            setEditing(null);
            reload();
          }}
          onCancel={() => setEditing(null)}
        />
      ) : (
        <Button onClick={() => setEditing({})}>Thêm địa chỉ</Button>
      )}
    </div>
  );
}
