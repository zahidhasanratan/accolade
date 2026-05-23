"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Globe2,
  Mail,
  Phone,
  Video,
} from "lucide-react";
import InnerBanner from "@/components/InnerBanner";
import { useAuth } from "@/components/AuthProvider";
import { submitTrainingRegistration } from "@/lib/auth";

const PROGRAM_TEXT =
  "Exemplar Global certified Lead Auditor Training Courses, delivered by Accolade Certifications";

const fieldClass =
  "w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#008b3e] focus:bg-white focus:ring-3 focus:ring-[#008b3e]/10";

const labelClass = "mb-1.5 block text-sm font-semibold text-slate-800";

const emptyForm = {
  name: "",
  position_organization: "",
  mobile: "",
  email: "",
  country: "",
  mother_tongue: "",
  education: "",
  iso_training_notes: "",
};

function RequiredMark() {
  return <span className="text-red-500"> *</span>;
}

function resolveCourseId(course) {
  return course?.courseId || course?.id || null;
}

export default function TrainingRegistrationForm({
  initialCourse = null,
  courses = [],
  contactInfo = null,
}) {
  const router = useRouter();
  const { member, ready, isLoggedIn, openAuthModal } = useAuth();
  const [selectedSlug, setSelectedSlug] = useState(initialCourse?.slug || "");
  const [submitted, setSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [idDocument, setIdDocument] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const course = useMemo(() => {
    if (!selectedSlug) {
      return initialCourse;
    }

    const fromList = courses.find((item) => item.slug === selectedSlug);
    if (fromList && resolveCourseId(fromList)) {
      return fromList;
    }

    if (initialCourse?.slug === selectedSlug) {
      return initialCourse;
    }

    return fromList || initialCourse;
  }, [courses, initialCourse, selectedSlug]);

  const courseId = resolveCourseId(course);

  useEffect(() => {
    if (initialCourse?.slug && !selectedSlug) {
      setSelectedSlug(initialCourse.slug);
    }
  }, [initialCourse?.slug, selectedSlug]);

  useEffect(() => {
    if (!ready || isLoggedIn) return;

    const redirectPath = selectedSlug
      ? `/training-registration?course=${encodeURIComponent(selectedSlug)}`
      : "/training-registration";
    openAuthModal("login", redirectPath);
  }, [ready, isLoggedIn, selectedSlug, openAuthModal]);

  useEffect(() => {
    if (!ready || !isLoggedIn || !member || submitted) return;

    setForm((prev) => ({
      ...prev,
      name: prev.name || member.name || "",
      email: prev.email || member.email || "",
      mobile: prev.mobile || member.phone || "",
    }));
  }, [ready, isLoggedIn, member, submitted]);

  const handleCourseChange = (e) => {
    const slug = e.target.value;
    setSelectedSlug(slug);
    setSubmitted(false);
    setSuccessMessage("");
    setErrors({});

    if (slug) {
      router.replace(`/training-registration?course=${encodeURIComponent(slug)}`, {
        scroll: false,
      });
    } else {
      router.replace("/training-registration", { scroll: false });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!courseId) {
      setErrors({
        course: ["Please select a training course."],
      });
      return;
    }

    setSubmitting(true);
    setSubmitted(false);
    setSuccessMessage("");
    setErrors({});

    try {
      const result = await submitTrainingRegistration(
        {
          training_course_id: courseId,
          ...form,
        },
        idDocument
      );

      if (result.unauthorized) {
        setSubmitted(false);
        openAuthModal(
          "login",
          selectedSlug
            ? `/training-registration?course=${encodeURIComponent(selectedSlug)}`
            : "/training-registration"
        );
        return;
      }

      if (result.ok) {
        const message =
          result.message ||
          "Thank you. Your registration request has been received.";
        setSuccessMessage(message);
        setSubmitted(true);
        setIdDocument(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (result.errors && Object.keys(result.errors).length > 0) {
        setErrors(result.errors);
        return;
      }

      setErrors({
        form: [result.message || "Unable to submit registration."],
      });
    } catch {
      setErrors({
        form: ["Something went wrong. Please try again."],
      });
    } finally {
      setSubmitting(false);
    }
  };

  const firstErrorMessage = () => {
    if (errors.form?.[0]) return errors.form[0];
    const firstKey = Object.keys(errors).find((key) => errors[key]?.[0]);
    return firstKey ? errors[firstKey][0] : "";
  };

  const errorText = (field) =>
    errors[field]?.[0] ? (
      <p className="mt-1 text-xs text-red-600">{errors[field][0]}</p>
    ) : null;

  const summaryItems = course
    ? [
        { label: "Program", value: PROGRAM_TEXT },
        { label: "Course", value: course.title },
        { label: "Duration", value: `${course.duration} Hours` },
        { label: "Time Zone", value: "Dhaka (GMT+6)" },
        { label: "Type", value: course.method },
        { label: "Language", value: course.language },
        { label: "Schedule", value: course.schedule || "—" },
        {
          label: "Payment",
          value: "Online payment link will be shared after the registration.",
        },
      ]
    : [];

  if (!ready) {
    return (
      <section className="bg-white px-4 py-20 text-center text-slate-600">
        Loading…
      </section>
    );
  }

  return (
    <>
      <InnerBanner title="Training Registration" current="Training Registration" />

      <section className="bg-gradient-to-b from-white via-[#fbfdfc] to-[#f4faf6] px-4 py-14">
        <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.8fr)]">
          <div className="relative mt-4 rounded-2xl border border-[#008b3e]/25 bg-white px-4 pb-8 pt-10 shadow-xl shadow-[#008b3e]/10 sm:px-7">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#008b3e] via-[#f39c12] to-[#008b3e]" />
            <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#008b3e]/35 bg-white px-10 py-2 text-sm font-bold text-[#008b3e] shadow-lg shadow-[#008b3e]/10">
              Book Now
            </div>

            {!isLoggedIn ? (
              <p className="py-8 text-center text-slate-600">
                Please log in using the popup to complete your booking form.
              </p>
            ) : submitted ? (
              <div className="py-6" role="alert" aria-live="polite">
                <div className="mb-4 rounded-lg border border-[#008b3e] bg-[#008b3e] px-4 py-3 text-center text-sm font-bold text-white shadow-md">
                  {successMessage}
                </div>
                <div className="rounded-xl border border-[#008b3e]/25 bg-[#f6fbf8] p-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#008b3e]" />
                  <p className="mt-4 text-lg font-extrabold text-[#257c3a]">Registration submitted</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{successMessage}</p>
                  <p className="mt-2 text-sm text-slate-600">
                    We will contact you at <strong>{member?.email}</strong> with next steps.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Link
                      href="/training-calendar"
                      className="inline-flex rounded-lg border border-[#008b3e] px-5 py-2.5 text-sm font-semibold text-[#008b3e] transition hover:bg-[#f6fbf8]"
                    >
                      Back to calendar
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setSuccessMessage("");
                        setForm({
                          ...emptyForm,
                          name: member?.name || "",
                          email: member?.email || "",
                          mobile: member?.phone || "",
                        });
                      }}
                      className="inline-flex cursor-pointer rounded-lg bg-[#008b3e] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#006f32]"
                    >
                      Submit another booking
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6 rounded-xl bg-[#f6fbf8] p-4">
                  <p className="flex items-start gap-2 text-sm font-semibold text-slate-800">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#008b3e]" />
                    Complete the form below to reserve your seat.
                  </p>
                  <p className="mt-2 text-xs leading-5 text-slate-600">
                    Fields marked with <span className="font-semibold text-red-500">*</span> are
                    required. Payment details will be shared after registration review.
                  </p>
                </div>

                {firstErrorMessage() && (
                  <div
                    className="mb-4 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
                    role="alert"
                  >
                    {firstErrorMessage()}
                  </div>
                )}

                <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                  <div>
                    <label htmlFor="course-select" className="mb-2 block text-base font-extrabold text-[#008b3e]">
                      Select training course
                      <RequiredMark />
                    </label>
                    <select
                      id="course-select"
                      value={selectedSlug}
                      onChange={handleCourseChange}
                      required
                      className={fieldClass}
                    >
                      <option value="">— Choose a course —</option>
                      {courses.map((item) => (
                        <option key={item.slug} value={item.slug}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                    {errorText("course")}
                    {errorText("training_course_id")}
                  </div>

                  {course && (
                    <div>
                      <label className="mb-2 block text-sm font-bold text-slate-700">
                        Course name
                      </label>
                      <div className={`${fieldClass} border-[#008b3e]/30 bg-white font-semibold`}>
                        {course.title}
                      </div>
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>
                        Your name
                        <RequiredMark />
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className={fieldClass}
                      />
                      {errorText("name")}
                    </div>
                    <div>
                      <label className={labelClass}>
                        Your position and organization
                        <RequiredMark />
                      </label>
                      <input
                        type="text"
                        name="position_organization"
                        required
                        value={form.position_organization}
                        onChange={handleChange}
                        placeholder="Position, Organization"
                        className={fieldClass}
                      />
                      {errorText("position_organization")}
                    </div>
                    <div>
                      <label className={labelClass}>
                        Mobile Number (with country code)
                        <RequiredMark />
                      </label>
                      <input
                        type="tel"
                        name="mobile"
                        required
                        value={form.mobile}
                        onChange={handleChange}
                        placeholder="+880..."
                        className={fieldClass}
                      />
                      {errorText("mobile")}
                    </div>
                    <div>
                      <label className={labelClass}>
                        Email for prompt communication
                        <RequiredMark />
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="name@example.com"
                        className={fieldClass}
                      />
                      {errorText("email")}
                    </div>
                    <div>
                      <label className={labelClass}>
                        Country of Residence
                        <RequiredMark />
                      </label>
                      <input
                        type="text"
                        name="country"
                        required
                        value={form.country}
                        onChange={handleChange}
                        placeholder="Your country"
                        className={fieldClass}
                      />
                      {errorText("country")}
                    </div>
                    <div>
                      <label className={labelClass}>
                        Your mother tongue
                        <RequiredMark />
                      </label>
                      <input
                        type="text"
                        name="mother_tongue"
                        required
                        value={form.mother_tongue}
                        onChange={handleChange}
                        placeholder="Your language"
                        className={fieldClass}
                      />
                      {errorText("mother_tongue")}
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Your highest educational qualification
                      <RequiredMark />
                    </label>
                    <input
                      type="text"
                      name="education"
                      required
                      value={form.education}
                      onChange={handleChange}
                      placeholder="Example: BSc, MSc, MBA, Diploma"
                      className={fieldClass}
                    />
                    {errorText("education")}
                  </div>

                  <div>
                    <label className={labelClass}>
                      Do you have previous training on any ISO Management system standard?
                    </label>
                    <textarea
                      name="iso_training_notes"
                      rows={5}
                      value={form.iso_training_notes}
                      onChange={handleChange}
                      placeholder="If yes, describe your previous ISO training."
                      className={fieldClass}
                    />
                    {errorText("iso_training_notes")}
                  </div>

                  <div>
                    <label htmlFor="id_document" className={labelClass}>
                      NID / Passport / Driving Licence / Student ID
                    </label>
                    <input
                      id="id_document"
                      type="file"
                      name="id_document"
                      accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
                      onChange={(event) => {
                        const file = event.target.files?.[0] || null;
                        setIdDocument(file);
                        if (errors.id_document) {
                          setErrors((prev) => {
                            const next = { ...prev };
                            delete next.id_document;
                            return next;
                          });
                        }
                      }}
                      className={`${fieldClass} cursor-pointer file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-[#008b3e] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-[#006f32]`}
                    />
                    <p className="mt-1.5 text-xs text-slate-500">
                      Optional. Upload a scan or photo (JPG, PNG, WEBP, or PDF, max 5 MB).
                    </p>
                    {idDocument ? (
                      <p className="mt-1 text-xs font-medium text-[#008b3e]">
                        Selected: {idDocument.name}
                      </p>
                    ) : null}
                    {errorText("id_document")}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || !courseId}
                    className="inline-flex w-full cursor-pointer items-center justify-center rounded-lg bg-[#008b3e] px-7 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-[#008b3e]/20 transition hover:-translate-y-0.5 hover:bg-[#006f32] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? "Submitting…" : "Submit Registration"}
                  </button>
                </form>
              </>
            )}
          </div>

          <aside className="relative rounded-2xl border border-[#f39c12]/30 bg-white px-4 pb-6 pt-12 shadow-xl shadow-[#f39c12]/10 sm:px-6 lg:sticky lg:top-32 lg:self-start">
            <div className="absolute inset-x-0 top-0 h-1.5 rounded-t-2xl bg-gradient-to-r from-[#f39c12] via-[#008b3e] to-[#f39c12]" />
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[#f39c12]/40 bg-white px-8 py-2 text-sm font-bold text-[#f39c12] shadow-lg shadow-[#f39c12]/10">
              Training Summary
            </div>

            {course ? (
              <>
                <div className="mb-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#f6fbf8] p-3">
                    <Clock3 className="h-5 w-5 text-[#008b3e]" />
                    <p className="mt-2 text-xs font-semibold text-slate-500">Duration</p>
                    <p className="font-bold text-slate-800">{course.duration} Hours</p>
                  </div>
                  <div className="rounded-xl bg-[#fff8ee] p-3">
                    <Video className="h-5 w-5 text-[#f39c12]" />
                    <p className="mt-2 text-xs font-semibold text-slate-500">Type</p>
                    <p className="font-bold text-slate-800">{course.method}</p>
                  </div>
                  <div className="rounded-xl bg-[#f6fbf8] p-3">
                    <Globe2 className="h-5 w-5 text-[#008b3e]" />
                    <p className="mt-2 text-xs font-semibold text-slate-500">Language</p>
                    <p className="font-bold text-slate-800">{course.language}</p>
                  </div>
                  <div className="rounded-xl bg-[#fff8ee] p-3">
                    <CalendarDays className="h-5 w-5 text-[#f39c12]" />
                    <p className="mt-2 text-xs font-semibold text-slate-500">Schedule</p>
                    <p className="text-sm font-bold leading-snug text-slate-800">
                      {course.schedule || "—"}
                    </p>
                  </div>
                </div>

                <div className="space-y-0 text-sm text-slate-700">
                  {summaryItems.map((item) => (
                    <div
                      key={item.label}
                      className="grid gap-1 border-b border-slate-200 py-3 sm:grid-cols-[105px_1fr] sm:gap-3"
                    >
                      <span className="text-xs font-bold uppercase tracking-wide text-slate-800">
                        {item.label}
                      </span>
                      <span className="leading-6">{item.value}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-sm text-slate-600">
                Select a course from the dropdown or open the{" "}
                <Link href="/training-calendar" className="font-semibold text-[#008b3e] hover:underline">
                  training calendar
                </Link>{" "}
                and click Book Now.
              </p>
            )}

            {contactInfo && (
              <div className="mt-5 rounded-xl border border-[#008b3e]/15 bg-[#f6fbf8] p-4 text-sm text-slate-700">
                <p className="font-bold text-slate-800">{contactInfo.sectionHeading}</p>
                {contactInfo.whatsapp && (
                  <p className="mt-3 flex gap-2">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#008b3e]" />
                    <span>
                      WhatsApp:{" "}
                      {contactInfo.whatsappHref ? (
                        <a
                          href={contactInfo.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#008b3e] hover:underline"
                        >
                          {contactInfo.whatsapp}
                        </a>
                      ) : (
                        <span className="font-semibold text-[#008b3e]">{contactInfo.whatsapp}</span>
                      )}
                    </span>
                  </p>
                )}
                {contactInfo.emails && (
                  <p className="mt-2 flex gap-2">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#008b3e]" />
                    <span>Email: {contactInfo.emails}</span>
                  </p>
                )}
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
