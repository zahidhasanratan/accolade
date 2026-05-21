import Link from "next/link";
import { Award } from "lucide-react";
import DashboardShell from "@/components/dashboard/DashboardShell";

export const metadata = {
  title: "My Certificate - Accolade Certifications",
};

export default function DashboardCertificatesPage() {
  return (
    <DashboardShell title="My Certificate">
      <div className="text-center">
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#fff8ee] text-[#f39c12]">
          <Award size={28} aria-hidden />
        </span>
        <h2 className="mt-4 text-2xl font-extrabold text-slate-800">My Certificate</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
          Your training certificates will appear here once this section is ready.
        </p>
        <Link
          href="/training-certificate-verify"
          className="mt-6 inline-flex rounded-full border border-[#2f9948]/30 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#2f9948] transition hover:bg-[#f0faf3]"
        >
          Verify training certificate
        </Link>
      </div>
    </DashboardShell>
  );
}
