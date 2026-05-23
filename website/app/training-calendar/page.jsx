import Link from "next/link";
import InnerBanner from "@/components/InnerBanner";
import { fetchTrainingCourses } from "@/lib/api";

export const metadata = {
  title: "Training Calendar - Accolade Certifications",
};

const tableHeaders = [
  "Sl. No.",
  "Training Title",
  "Schedule",
  "Duration (Hours)",
  "Delivery method",
  "Course Fees",
  "Language",
  "Registration process",
];

export default async function TrainingCalendar() {
  const trainingCourses = await fetchTrainingCourses();

  return (
    <>
      <InnerBanner title="Training Calendar" current="Training Calendar" />

      <section className="bg-white px-4 py-14">
        <div className="mx-auto w-full max-w-7xl">
          <div className="relative rounded border border-[#2f9948]/45 bg-white px-3 pb-4 pt-7 shadow-sm">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-md bg-[#008b3e] px-6 py-2 text-sm font-bold text-white shadow-md">
              Training Schedule
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px] border-collapse text-left text-base text-slate-700">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70">
                    {tableHeaders.map((header) => (
                      <th
                        key={header}
                        className="border-r border-slate-200 px-4 py-3 font-semibold text-slate-800 last:border-r-0"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {trainingCourses.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-8 text-center text-slate-500">
                        No training courses scheduled at the moment.
                      </td>
                    </tr>
                  ) : (
                    trainingCourses.map((row, index) => (
                      <tr
                        key={row.slug || row.id || index}
                        className={`border-b border-slate-200 transition hover:bg-[#d4edda] ${
                          index % 2 === 0 ? "bg-white" : "bg-[#dcefe3]"
                        }`}
                      >
                        <td className="border-r border-slate-200 px-4 py-4 text-center font-bold text-slate-900">
                          {index + 1}
                        </td>
                        <td className="max-w-[280px] border-r border-slate-200 px-4 py-4 font-medium text-slate-800">
                          {row.title}
                        </td>
                        <td className="border-r border-slate-200 px-4 py-4">
                          {row.schedule || "—"}
                        </td>
                        <td className="border-r border-slate-200 px-4 py-4 text-center">
                          {row.duration}
                        </td>
                        <td className="border-r border-slate-200 px-4 py-4">
                          {row.method}
                        </td>
                        <td className="border-r border-slate-200 px-4 py-4">
                          {row.fees}
                        </td>
                        <td className="border-r border-slate-200 px-4 py-4">
                          {row.language}
                        </td>
                        <td className="px-4 py-4 text-center">
                          {row.hasMoreDetails ? (
                            <Link
                              href={`/training-details/${row.slug}`}
                              className="inline-flex min-w-[118px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#008b3e] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#006f32] hover:shadow-md"
                            >
                              More details
                            </Link>
                          ) : (
                            <span className="text-sm text-slate-400">—</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
