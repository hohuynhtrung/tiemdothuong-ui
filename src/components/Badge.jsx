export default function Badge({ count }) {
  if (!count) return null;
  return (
    <span className="absolute -right-3 -top-3 min-w-4 rounded-full bg-accent px-1 text-center text-[10px] font-bold leading-4 text-white">
      {count > 99 ? "99+" : count}
    </span>
  );
}
