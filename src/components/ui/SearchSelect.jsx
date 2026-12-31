import { useCallback, useState } from "react";
import { useClickOutside } from "../../hooks/useClickOutside";

const normalize = (s) =>
  s
    .toLowerCase()
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export default function SearchSelect({
  label,
  value,
  options,
  onSelect,
  error,
  disabled,
  placeholder,
}) {
  const [text, setText] = useState(null); // null: đang đóng
  const close = useCallback(() => setText(null), []);
  const ref = useClickOutside(close);
  const open = text !== null && !disabled;
  const matches = open
    ? (options ?? []).filter((o) => normalize(o.name).includes(normalize(text)))
    : [];

  function pick(option) {
    onSelect(option);
    close();
  }

  function onKeyDown(e) {
    if (e.key === "Escape" || e.key === "Tab") close();
    if (e.key === "Enter") {
      e.preventDefault(); // không gửi form khi đang chọn
      if (open && matches[0]) pick(matches[0]);
    }
  }

  return (
    <div ref={ref} className="relative">
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">{label}</span>
        <input
          role="combobox"
          aria-expanded={open}
          autoComplete="off"
          disabled={disabled}
          value={open ? text : value}
          placeholder={open && value ? value : placeholder}
          onFocus={() => setText("")}
          onClick={() => !open && setText("")}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
          className={`w-full rounded-xl border bg-white px-4 py-3 outline-none focus:border-brand-500 disabled:opacity-50 ${
            error ? "border-accent" : "border-brand-200"
          }`}
        />
      </label>
      {open && (
        <ul className="absolute inset-x-0 top-full z-30 mt-1 max-h-60 overflow-y-auto rounded-xl border border-brand-200 bg-white p-1 text-sm shadow-xl">
          {!options && <li className="p-3 text-ink/60">Đang tải...</li>}
          {options && !matches.length && (
            <li className="p-3">Không tìm thấy</li>
          )}
          {matches.map((o) => (
            <li key={o.code}>
              <button
                type="button"
                onClick={() => pick(o)}
                className="w-full rounded-lg px-3 py-2 text-left hover:bg-brand-50"
              >
                {o.name}
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && <span className="mt-1 block text-sm text-accent">{error}</span>}
    </div>
  );
}
