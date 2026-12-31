export const navClass = (active, bottom) =>
  bottom
    ? `flex flex-1 flex-col items-center gap-1 pb-2 pt-3 text-[11px] font-semibold ${active ? "text-accent" : "text-ink"}`
    : `grid h-10 w-10 place-items-center rounded-full hover:bg-brand-50 ${active ? "bg-brand-50 text-accent" : "text-brand-700"}`;
