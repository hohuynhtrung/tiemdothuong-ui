export default function PageTitle({ children }) {
  return (
    <h1 className="mb-8 text-3xl font-extrabold">
      <span className="accent-line">{children}</span>
    </h1>
  );
}
