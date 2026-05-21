import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronRight,
  FileCheck,
  Sparkles,
} from "lucide-react";
import InnerBanner from "@/components/InnerBanner";
import { fetchHomeService } from "@/lib/api";
import { resolveServiceIcon } from "@/lib/serviceIcons";
import { notFound } from "next/navigation";

function isExternalUrl(url) {
  return /^https?:\/\//i.test(url || "");
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await fetchHomeService(slug);

  return {
    title: data?.service?.title
      ? `${data.service.title} - Accolade Certifications`
      : "Service Details",
  };
}

export default async function ServiceDetails({ params }) {
  const { slug } = await params;
  const data = await fetchHomeService(slug);

  if (!data?.service) {
    notFound();
  }

  const { service, all } = data;
  const Icon = resolveServiceIcon(service.icon);
  const heroImage = service.image || "/slider/1.jpg";
  const bannerImage = service.image || "/about.jpg";

  return (
    <>
      <InnerBanner
        title={service.title}
        parent="Home"
        current={service.title}
        bannerImage={bannerImage}
      />

      <section className="bg-white px-4 py-14">
        <div className="mx-auto w-full max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
            <div className="space-y-8">
              {service.image ? (
                <div className="relative overflow-hidden rounded-2xl">
                  <div className="relative h-[220px] w-full sm:h-[280px] md:h-[340px]">
                    <Image
                      src={heroImage}
                      alt={service.title}
                      fill
                      className="object-cover"
                      priority
                      unoptimized={isExternalUrl(heroImage)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                      <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur-sm">
                        <Sparkles size={12} />
                        Our Service
                      </span>
                      <h1 className="text-2xl font-extrabold text-white sm:text-3xl md:text-4xl">
                        {service.title}
                      </h1>
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="relative overflow-hidden rounded-2xl border border-[#2f9948]/15 bg-gradient-to-br from-[#f6fbf8] via-white to-[#f0faf3] p-6 shadow-lg md:p-8">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#2f9948]/5" />
                <div className="absolute -bottom-6 -left-6 h-20 w-20 rounded-full bg-[#f39c12]/5" />
                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f39c12]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#f39c12]">
                    <Icon size={13} />
                    Service Overview
                  </span>
                  <h1 className="mt-4 text-xl font-extrabold leading-tight text-slate-800 sm:text-2xl md:text-3xl">
                    {service.title}
                  </h1>
                  <p className="mt-4 text-base leading-8 text-slate-600">
                    {service.excerpt}
                  </p>
                </div>
              </div>

              {service.content ? (
                <div
                  className="cms-html max-w-4xl text-slate-700"
                  dangerouslySetInnerHTML={{ __html: service.content }}
                />
              ) : null}

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#f39c12] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-[#f39c12]/20 transition hover:-translate-y-0.5 hover:bg-[#de8d0f]"
              >
                Contact Us
                <ArrowRight size={16} />
              </Link>
            </div>

            <aside className="lg:sticky lg:top-32 lg:self-start">
              <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg">
                <div className="border-b border-slate-100 bg-gradient-to-r from-[#008b3e] to-[#2f9948] px-5 py-4">
                  <h3 className="flex items-center gap-2 text-base font-bold text-white">
                    <FileCheck size={18} />
                    All Services
                  </h3>
                </div>
                <div className="p-3">
                  {all.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/services/${item.slug}`}
                      className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition ${
                        item.slug === slug
                          ? "bg-[#2f9948]/10 text-[#2f9948]"
                          : "text-slate-600 hover:bg-slate-50 hover:text-[#2f9948]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {item.slug === slug && (
                          <span className="h-2 w-2 rounded-full bg-[#2f9948]" />
                        )}
                        {item.title}
                      </span>
                      <ChevronRight
                        size={14}
                        className="shrink-0 text-slate-400"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
