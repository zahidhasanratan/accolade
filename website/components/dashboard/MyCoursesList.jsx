"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarDays, Clock3 } from "lucide-react";
import { fetchMyTrainingRegistrations } from "@/lib/auth";

function statusClass(status) {
  const value = (status || "pending").toLowerCase();
  if (value === "approved") {
    return "bg-[#edf8f0] text-[#2f9948]";
  }
  if (value === "rejected") {
    return "bg-red-50 text-red-700";
  }
  return "bg-[#fff8ee] text-[#c45f0a]";
}

function formatDate(iso) {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function MyCoursesList() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    fetchMyTrainingRegistrations().then((result) => {
      if (!active) return;
      if (result.ok) {
        setRegistrations(result.registrations);
      } else {
        setError(result.message || "Unable to load your courses.");
      }
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p className="text-sm text-slate-500">Loading your courses…</p>;
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold text-slate-800">My Course</h2>
        <p className="mt-1 text-sm text-slate-500">
          Training courses you have applied for.
        </p>
      </div>

      {error ? (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      ) : null}

      {registrations.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center">
          <p className="text-sm text-slate-600">You have not applied for any courses yet.</p>
          <Link
            href="/training-calendar"
            className="mt-4 inline-flex rounded-full bg-[#2f9948] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition hover:brightness-105"
          >
            Browse training calendar
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {registrations.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-slate-200 p-5 transition hover:border-[#2f9948]/30 hover:shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    {item.course?.title || "Training course"}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Applied on {formatDate(item.submittedAt)}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${statusClass(item.status)}`}
                >
                  {item.status || "pending"}
                </span>
              </div>

              <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                <p className="inline-flex items-center gap-2">
                  <CalendarDays size={16} className="text-[#2f9948]" aria-hidden />
                  {item.course?.schedule || "Schedule TBA"}
                </p>
                <p className="inline-flex items-center gap-2">
                  <Clock3 size={16} className="text-[#f39c12]" aria-hidden />
                  {item.course?.method || "—"}
                  {item.course?.fees ? ` · ${item.course.fees}` : ""}
                </p>
              </div>

              {item.course?.slug ? (
                <Link
                  href={`/training-details/${item.course.slug}`}
                  className="mt-4 inline-flex text-xs font-bold uppercase tracking-wide text-[#2f9948] hover:underline"
                >
                  View course details
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
