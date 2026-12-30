export default function AuthCard({ title, subtitle, children }) {
  return (
    <section className="bg-brand-50 px-4 py-12 sm:py-20">
      <div className="mx-auto max-w-md rounded-3xl bg-white p-6 shadow-xl shadow-brand-100 sm:p-10">
        <h1 className="text-3xl font-extrabold">
          <span className="accent-line">{title}</span>
        </h1>
        {subtitle && <p className="mt-4 text-sm text-ink/70">{subtitle}</p>}
        <div className="mt-8 space-y-4">{children}</div>
      </div>
    </section>
  );
}
