"use client";

import { ArrowRight } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";

export default function BookNowButton({ courseSlug, className = "" }) {
  const { startBooking } = useAuth();

  return (
    <button
      type="button"
      onClick={() => startBooking(courseSlug)}
      className={
        className ||
        "mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#008b3e] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-[#008b3e]/20 transition hover:-translate-y-0.5 hover:bg-[#006f32] hover:shadow-xl"
      }
    >
      Book Now
      <ArrowRight size={16} />
    </button>
  );
}
