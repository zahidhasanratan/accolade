export default function CertificateDetailTable({ title, rows }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <h2 className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-center text-lg font-bold text-[#2f9948]">
        {title}
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm text-slate-800">
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-slate-200 last:border-b-0">
                <th className="w-[42%] bg-slate-100 px-4 py-3 align-top font-semibold text-slate-700">
                  {row.label}
                </th>
                <td className="px-4 py-3 align-top">
                  {row.highlight ? (
                    <span className="text-lg font-bold text-slate-900">{row.value || "N/A"}</span>
                  ) : (
                    <span>{row.value || "N/A"}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
