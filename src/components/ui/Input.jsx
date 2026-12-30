export default function Input({ label, error, ...props }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <input
        className={`w-full rounded-xl border bg-white px-4 py-3 outline-none transition focus:ring-4 focus:ring-brand-100 ${
          error ? "border-accent" : "border-brand-200 focus:border-brand-500"
        }`}
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error && <span className="mt-1 block text-sm text-accent">{error}</span>}
    </label>
  );
}
