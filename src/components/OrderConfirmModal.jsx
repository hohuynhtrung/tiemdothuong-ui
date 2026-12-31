import { useEffect, useRef } from "react";
import Button from "./ui/Button";
import SlideToConfirm from "./ui/SlideToConfirm";
import { vnd } from "../lib/format";

export default function OrderConfirmModal({
  address,
  paymentMethod,
  total,
  loading,
  onConfirm,
  onClose,
}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onCancel={(e) => loading && e.preventDefault()}
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-3xl p-6 text-ink backdrop:bg-ink/40"
    >
      <h2 className="text-center text-xl font-extrabold">
        <span className="accent-line">Xác nhận đặt hàng</span>
      </h2>
      <div className="mt-5 space-y-2 rounded-2xl bg-brand-50 p-4 text-sm">
        <p>
          <b>{address.recipient}</b>, {address.phone}
        </p>
        <p>
          {[address.street, address.ward, address.district, address.province]
            .filter(Boolean)
            .join(", ")}
        </p>
        <p>
          {paymentMethod === "COD"
            ? "Trả tiền khi nhận hàng"
            : "Chuyển khoản QR (SePay)"}
        </p>
        <p className="flex justify-between border-t border-brand-200 pt-2 text-base font-bold text-accent">
          <span>Tổng tiền</span>
          <span>{vnd(total)}</span>
        </p>
      </div>
      <div className="mt-5 space-y-3">
        <SlideToConfirm
          label="Vuốt để đặt hàng"
          loading={loading}
          onConfirm={onConfirm}
        />
        <Button
          variant="outline"
          className="w-full"
          disabled={loading}
          onClick={onClose}
        >
          Hủy
        </Button>
      </div>
    </dialog>
  );
}
