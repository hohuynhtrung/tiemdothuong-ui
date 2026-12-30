import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import Button from "./ui/Button";
import { useLoginModal } from "../stores/loginModal";

export default function LoginModal() {
  const { from, close } = useLoginModal();
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (from && !ref.current.open) ref.current.showModal();
    if (!from && ref.current.open) ref.current.close();
  }, [from]);

  function goLogin() {
    close();
    navigate("/login", { state: { from } });
  }

  return (
    <dialog
      ref={ref}
      onClose={close}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-3xl p-8 text-center text-ink backdrop:bg-ink/40"
    >
      <h2 className="text-xl font-extrabold">
        <span className="accent-line">Bạn chưa đăng nhập</span>
      </h2>
      <p className="mt-4 text-sm text-ink/70">
        Đăng nhập để dùng giỏ hàng và danh sách yêu thích.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Button variant="outline" onClick={close}>
          Để sau
        </Button>
        <Button onClick={goLogin}>Đăng nhập</Button>
      </div>
    </dialog>
  );
}
