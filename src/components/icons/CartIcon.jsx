export default function CartIcon({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 4h2l2.500 11h11L21 7H6" />
      <circle cx="9" cy="20" r="1.500" />
      <circle cx="17" cy="20" r="1.500" />
    </svg>
  );
}
