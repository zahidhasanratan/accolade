import Link from "next/link";
import BookNowButton from "@/components/BookNowButton";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Globe2,
  GraduationCap,
  Video,
} from "lucide-react";
import InnerBanner from "@/components/InnerBanner";
import { fetchTrainingCourse } from "@/lib/api";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = await fetchTrainingCourse(slug);

  return {
    title: course ? `${course.title} - Accolade Certifications` : "Training Details",
  };
}

export default async function TrainingDetails({ params }) {
  const { slug } = await params;
  const course = await fetchTrainingCourse(slug);

  if (!course) {
    notFound();
  }

  const facts = [
    {
      label: "Schedule",
      value: course.schedule || "—",
      icon: CalendarDays,
      color: "text-[#2f9948]",
      bg: "bg-[#2f9948]/10",
    },
    {
      label: "Duration",
      value: `${course.duration} Hours`,
      icon: Clock3,
      color: "text-[#f39c12]",
      bg: "bg-[#f39c12]/10",
    },
    {
      label: "Delivery",
      value: course.method,
      icon: Video,
      color: "text-[#2f9948]",
      bg: "bg-[#2f9948]/10",
    },
    {
      label: "Language",
      value: course.language,
      icon: Globe2,
      color: "text-[#f39c12]",
      bg: "bg-[#f39c12]/10",
    },
  ];

  const highlights = Array.isArray(course.highlights) ? course.highlights : [];

  return (
    <>
      <InnerBanner title="Training Details" current="Training Details" />

      <section className="bg-white px-4 py-14">
        <div className="mx-auto w-full max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
            <div className="space-y-8">
              <div className="relative overflow-hidden rounded-2xl border border-[#2f9948]/15 bg-gradient-to-br from-[#f6fbf8] via-white to-[#f0faf3] p-6 shadow-lg md:p-8">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#2f9948]/5" />
                <div className="absolute -bottom-6 -left-6 h-20 w-20 rounded-full bg-[#f39c12]/5" />
                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2f9948]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#2f9948]">
                    <GraduationCap size={13} />
                    Course Overview
                  </span>
                  <h1 className="mt-4 text-xl font-extrabold leading-tight text-slate-800 sm:text-2xl md:text-3xl">
                    {course.title}
                  </h1>
                  {course.overview && (
                    <p className="mt-4 text-base leading-8 text-slate-600">{course.overview}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {facts.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={fact.label}
                      className="rounded-xl border border-slate-100 bg-white p-4 text-center shadow-sm"
                    >
                      <span
                        className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl ${fact.bg}`}
                      >
                        <Icon size={20} className={fact.color} />
                      </span>
                      <p className="mt-3 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                        {fact.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-800">{fact.value}</p>
                    </div>
                  );
                })}
              </div>

              {highlights.length > 0 && (
                <div>
                  <h2 className="text-xl font-extrabold text-[#1a2b3c] sm:text-2xl">
                    What You Will Get
                  </h2>
                  <ul className="mt-6 space-y-5">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-[#2f9948] text-[#2f9948]"
                          aria-hidden
                        >
                          <CheckCircle2 size={12} strokeWidth={2.5} />
                        </span>
                        <span className="text-sm leading-relaxed text-[#4a5568] sm:text-base">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className="lg:sticky lg:top-32 lg:self-start">
              <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg">
                <div className="border-b border-slate-100 bg-gradient-to-r from-[#008b3e] to-[#2f9948] px-5 py-4">
                  <h3 className="flex items-center gap-2 text-base font-bold text-white">
                    <GraduationCap size={18} />
                    Course Summary
                  </h3>
                </div>
                <div className="p-5">
                  <div className="space-y-0">
                    <div className="flex items-center justify-between border-b border-slate-100 py-3">
                      <span className="text-sm font-semibold text-slate-800">Course Fees</span>
                      <span className="text-right text-sm text-slate-600">{course.fees}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-slate-100 py-3">
                      <span className="text-sm font-semibold text-slate-800">Duration</span>
                      <span className="text-sm text-slate-600">{course.duration} Hours</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-slate-100 py-3">
                      <span className="text-sm font-semibold text-slate-800">Delivery</span>
                      <span className="text-sm text-slate-600">{course.method}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-slate-100 py-3">
                      <span className="text-sm font-semibold text-slate-800">Language</span>
                      <span className="text-sm text-slate-600">{course.language}</span>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm font-semibold text-slate-800">Schedule</span>
                      <span className="max-w-[150px] text-right text-sm text-slate-600">
                        {course.schedule || "—"}
                      </span>
                    </div>
                  </div>

                  <BookNowButton courseSlug={course.slug} />

                  <Link
                    href="/training-calendar"
                    className="mt-3 inline-flex w-full items-center justify-center rounded-lg border border-slate-200 px-6 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#2f9948] hover:text-[#2f9948]"
                  >
                    Back to calendar
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
