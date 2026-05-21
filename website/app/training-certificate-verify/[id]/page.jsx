"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import InnerBanner from "@/components/InnerBanner";
import CertificateDetailTable from "@/components/certificate/CertificateDetailTable";
import { formatDisplayDate, getTrainingCertificate } from "@/lib/api";

export default function TrainingCertificateVerifyDetailPage() {
  const params = useParams();
  const id = params?.id;
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    let active = true;

    (async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getTrainingCertificate(id);
        if (active) {
          setCertificate(data.certificate);
        }
      } catch {
        if (active) {
          setError("Training certificate not found or unavailable.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [id]);

  const rows = certificate
    ? [
        { label: "Name", value: certificate.company_name, highlight: true },
        { label: "ISO", value: certificate.iso },
        { label: "ISO2", value: certificate.iso2 },
        { label: "Subject", value: certificate.subject },
        { label: "Course No", value: certificate.courseNo },
        { label: "Schedule", value: certificate.schedule },
        { label: "Certificate Number", value: certificate.certificate_number },
        { label: "Duration", value: certificate.duration },
        { label: "Venue", value: certificate.venue },
        { label: "Lead Tutor", value: certificate.leadTutor },
        {
          label: "Date of Registration",
          value: formatDisplayDate(certificate.date_of_registration),
        },
        { label: "Status", value: certificate.status },
      ]
    : [];

  return (
    <>
      <InnerBanner
        title="Certification Details"
        current="Training Certificate Verification"
      />

      <section className="bg-gradient-to-b from-white via-[#fbfdfc] to-[#f4faf6] px-4 py-16">
        <div className="mx-auto w-full max-w-4xl">
          <Link
            href="/training-certificate-verify"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#2f9948] hover:text-[#257c3a]"
          >
            <ArrowLeft size={16} />
            Back to search
          </Link>

          {loading ? (
            <p className="text-center text-sm text-slate-600">Loading certificate details...</p>
          ) : null}

          {error ? (
            <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-4 text-center text-sm text-red-700">
              {error}
            </p>
          ) : null}

          {!loading && !error && certificate ? (
            <CertificateDetailTable title="Certification Details" rows={rows} />
          ) : null}
        </div>
      </section>
    </>
  );
}
