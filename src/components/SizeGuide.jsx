const SIZES = [
  ["S", "150 - 160", "43 - 52"],
  ["M", "160 - 167", "53 - 60"],
  ["L", "168 - 174", "61 - 70"],
  ["XL", "175 - 182", "71 - 80"],
];

export default function SizeGuide() {
  return (
    <div className="mt-8">
      <h2 className="mb-3 font-bold">
        <span className="accent-line">Hướng dẫn chọn size</span>
      </h2>
      <table className="w-full overflow-hidden rounded-2xl text-center text-sm">
        <thead className="bg-brand-100">
          <tr>
            <th className="p-3">Size</th>
            <th className="p-3">Chiều cao (cm)</th>
            <th className="p-3">Cân nặng (kg)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-100 bg-brand-50">
          {SIZES.map(([size, height, weight]) => (
            <tr key={size}>
              <th className="p-3">{size}</th>
              <td className="p-3">{height}</td>
              <td className="p-3">{weight}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-xs italic text-ink/60">
        Số đo tham khảo. Nếu nằm giữa hai size, hãy chọn size lớn hơn.
      </p>
    </div>
  );
}
