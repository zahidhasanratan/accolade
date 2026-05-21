"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Building2, Eye, FileSearch, Search, ShieldCheck } from "lucide-react";
import InnerBanner from "@/components/InnerBanner";
import { formatDisplayDate, searchIsoCertificates } from "@/lib/api";

export default function CertificateVerifyPage() {
  const [form, setForm] = useState({
    name: "",
    certificate: "",
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const canSearch = useMemo(
    () => form.name.trim() !== "" && form.certificate.trim() !== "",
    [form.name, form.certificate],
  );

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!canSearch) return;

    setLoading(true);
    setError("");
    setResults(null);

    try {
      const data = await searchIsoCertificates(form.name, form.certificate);
      setResults(data);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <InnerBanner
        title="Certificate Verification"
        current="Certificate Verification"
      />

      <section className="bg-gradient-to-b from-white via-[#fbfdfc] to-[#f4faf6] px-4 py-16">
        <div className="mx-auto w-full max-w-5xl">
          <div className="mb-8 text-center">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#2f9948]/10 text-[#2f9948] ring-1 ring-[#2f9948]/20">
              <ShieldCheck size={28} />
            </span>
            <h1 className="mt-4 text-2xl font-extrabold text-[#2f9948] md:text-3xl">
              Certificate Verification
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Verify company certificates issued by Accolade Certifications using
              the company name and full certificate number.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#2f9948]/20 bg-white p-5 shadow-xl shadow-[#2f9948]/10 md:p-8"
          >
            <div className="rounded-xl bg-slate-50 p-4 md:p-5">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-700">
                    <Building2 size={16} className="text-[#2f9948]" />
                    Company Name
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter Company Name"
                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#2f9948] focus:ring-3 focus:ring-[#2f9948]/10"
                  />
                  <span className="mt-2 block text-xs text-slate-500">
                    Type first 4 letters of company name.
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-700">
                    <FileSearch size={16} className="text-[#2f9948]" />
                    Certificate Number
                  </span>
                  <input
                    type="text"
                    name="certificate"
                    value={form.certificate}
                    onChange={handleChange}
                    placeholder="Enter Certificate Number"
                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#2f9948] focus:ring-3 focus:ring-[#2f9948]/10"
                  />
                  <span className="mt-2 block text-xs text-slate-500">
                    Enter the full certificate number.
                  </span>
                </label>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <button
                type="submit"
                disabled={!canSearch || loading}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#2f9948] px-12 py-3 text-sm font-bold text-white shadow-lg shadow-[#2f9948]/20 transition hover:-translate-y-0.5 hover:bg-[#257c3a] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                <Search size={16} />
                {loading ? "Searching..." : "Search"}
              </button>
            </div>
          </form>

          {error ? (
            <p className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-700">
              {error}
            </p>
          ) : null}

          {results && results.length > 0 ? (
            <div className="mt-10">
              <h2 className="mb-4 text-center text-lg font-bold text-slate-800">
                Search Results
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm text-slate-800">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      <th className="px-4 py-3 font-semibold">Sl</th>
                      <th className="px-4 py-3 font-semibold">Company Name</th>
                      <th className="px-4 py-3 font-semibold">Certificate Number</th>
                      <th className="px-4 py-3 font-semibold">Issue Date</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold">View</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((item, index) => (
                      <tr key={item.id} className="border-b border-slate-100 last:border-b-0">
                        <td className="px-4 py-3">{index + 1}</td>
                        <td className="px-4 py-3 font-semibold">{item.company_name}</td>
                        <td className="px-4 py-3">{item.certificate_number}</td>
                        <td className="px-4 py-3">
                          {formatDisplayDate(item.date_of_issue)}
                        </td>
                        <td className="px-4 py-3">{item.status || "N/A"}</td>
                        <td className="px-4 py-3">
                          <Link
                            href={`/certificate-verify/${item.id}`}
                            className="inline-flex items-center gap-1 font-semibold text-[#2f9948] hover:text-[#257c3a]"
                          >
                            <Eye size={16} />
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {results && results.length === 0 ? (
            <p className="mt-8 rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-center text-sm font-medium text-amber-800">
              Your certificate was not found.
            </p>
          ) : null}
        </div>
      </section>
    </>
  );
}
