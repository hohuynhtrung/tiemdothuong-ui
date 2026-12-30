const styles = {
  primary: "bg-accent text-white hover:bg-accent-dark",
  outline: "border border-brand-500 text-brand-700 hover:bg-brand-50",
};

export default function Button({
  variant = "primary",
  loading,
  disabled,
  className = "",
  children,
  ...props
}) {
  return (
    <button
      {...props}
      disabled={loading || disabled}
      className={`rounded-full px-6 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${styles[variant]} ${className}`}
    >
      {loading ? "Đang xử lý..." : children}
    </button>
  );
}
