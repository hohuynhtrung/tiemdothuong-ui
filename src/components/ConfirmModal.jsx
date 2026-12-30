import { useEffect, useRef } from "react";
import Button from "./ui/Button";
import { answer, useConfirm } from "../stores/confirm";

export default function ConfirmModal() {
  const options = useConfirm((s) => s.options);
  const ref = useRef(null);

  useEffect(() => {
    if (options && !ref.current.open) ref.current.showModal();
    if (!options && ref.current.open) ref.current.close();
  }, [options]);

  return (
    <dialog
      ref={ref}
      onClose={() => answer(false)}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-3xl p-8 text-center text-ink backdrop:bg-ink/40"
    >
      <h2 className="text-xl font-extrabold">
        <span className="accent-line">{options?.title}</span>
      </h2>
      <p className="mt-4 text-sm text-ink/70">{options?.message}</p>
      <div className="mt-6 flex justify-center gap-3">
        <Button variant="outline" onClick={() => answer(false)}>
          Không
        </Button>
        <Button onClick={() => answer(true)}>{options?.confirmText}</Button>
      </div>
    </dialog>
  );
}
