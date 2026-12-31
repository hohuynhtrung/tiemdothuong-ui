export default function Logo({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap text-xl font-extrabold text-brand-700 ${className}`}
    >
      <img src="/favicon.svg" alt="" className="h-9 w-9" />
      <span>
        Tiệm đồ{" "}
        <span className="underline decoration-accent decoration-[3px] underline-offset-[6px]">
          thường
        </span>
      </span>
    </span>
  );
}
