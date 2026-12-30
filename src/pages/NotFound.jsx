import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="py-32 text-center">
      <h1 className="text-3xl font-extrabold">
        <span className="accent-line">Trang chưa có</span>
      </h1>
      <Link to="/" className="mt-8 inline-block font-semibold text-brand-700">
        Về trang chủ
      </Link>
    </div>
  );
}
