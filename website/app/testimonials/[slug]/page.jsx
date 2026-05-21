import Image from "next/image";
import { Quote } from "lucide-react";
import InnerBanner from "@/components/InnerBanner";
import { fetchHomeTestimonial } from "@/lib/api";
import { notFound } from "next/navigation";

function isExternalUrl(url) {
  return /^https?:\/\//i.test(url || "");
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await fetchHomeTestimonial(slug);

  return {
    title: data?.testimonial?.name
      ? `${data.testimonial.name} - Client Feedback`
      : "Testimonial",
  };
}

export default async function TestimonialDetails({ params }) {
  const { slug } = await params;
  const data = await fetchHomeTestimonial(slug);

  if (!data?.testimonial) {
    notFound();
  }

  const { testimonial } = data;
  const avatar = testimonial.image || "/slider/2.jpg";

  return (
    <>
      <InnerBanner
        title="Client Feedback"
        parent="Home"
        current={testimonial.name}
        bannerImage={avatar}
      />

      <section className="bg-white px-4 py-14">
        <div className="mx-auto w-full max-w-3xl">
          <article className="rounded-2xl border border-[#2f9948]/25 bg-gradient-to-b from-[#f8fbf9] to-white p-8 shadow-xl">
            <div className="mb-6 flex items-center gap-4">
              <Image
                src={avatar}
                alt={testimonial.name}
                width={72}
                height={72}
                className="h-[72px] w-[72px] rounded-full object-cover ring-2 ring-[#2f9948]/20"
                unoptimized={isExternalUrl(avatar)}
              />
              <div>
                <h1 className="text-xl font-extrabold text-slate-800">
                  {testimonial.name}
                </h1>
                <p className="mt-1 text-sm font-semibold text-[#2f9948]">
                  {testimonial.designation}
                </p>
              </div>
              <Quote size={24} className="ml-auto text-[#2f9948]/40" />
            </div>

            <p className="text-base leading-8 text-slate-600">
              &ldquo;{testimonial.excerpt}&rdquo;
            </p>

            {testimonial.content ? (
              <div
                className="cms-html mt-8 border-t border-slate-100 pt-8 text-slate-700"
                dangerouslySetInnerHTML={{ __html: testimonial.content }}
              />
            ) : null}
          </article>
        </div>
      </section>
    </>
  );
}
