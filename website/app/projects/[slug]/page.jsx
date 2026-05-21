import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronRight,
  Folder,
  Sparkles,
  Target,
} from "lucide-react";
import InnerBanner from "@/components/InnerBanner";
import { fetchHomeProject } from "@/lib/api";
import { notFound } from "next/navigation";

function isExternalUrl(url) {
  return /^https?:\/\//i.test(url || "");
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await fetchHomeProject(slug);

  return {
    title: data?.project?.title
      ? `${data.project.title} - Accolade Certifications`
      : "Project Details",
  };
}

export default async function ProjectDetails({ params }) {
  const { slug } = await params;
  const data = await fetchHomeProject(slug);

  if (!data?.project) {
    notFound();
  }

  const { project, all } = data;
  const heroImage = project.image || "/slider/1.jpg";

  return (
    <>
      <InnerBanner
        title={project.title}
        parent="Home"
        current="Project Details"
        bannerImage={heroImage}
      />

      <section className="bg-white px-4 py-14">
        <div className="mx-auto w-full max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            <div className="space-y-8">
              <div className="relative overflow-hidden rounded-2xl">
                <div className="relative h-[240px] w-full sm:h-[300px] md:h-[360px]">
                  <Image
                    src={heroImage}
                    alt={project.title}
                    fill
                    className="object-cover"
                    priority
                    unoptimized={isExternalUrl(heroImage)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900/50 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur-sm">
                    <Folder size={12} />
                    {project.category || "Our Project"}
                  </span>
                  <h1 className="text-2xl font-extrabold text-white sm:text-3xl md:text-4xl">
                    {project.title}
                  </h1>
                  <p className="mt-2 text-sm text-white/80 sm:text-base">
                    {project.excerpt}
                  </p>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-[#2f9948]/15 bg-gradient-to-br from-[#f6fbf8] via-white to-[#f0faf3] p-6 shadow-lg md:p-8">
                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2f9948]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#2f9948]">
                    <Sparkles size={13} />
                    Project Overview
                  </span>
                  <p className="mt-4 text-base leading-8 text-slate-600">
                    {project.excerpt}
                  </p>
                </div>
              </div>

              {project.content ? (
                <div
                  className="cms-html max-w-4xl text-slate-700"
                  dangerouslySetInnerHTML={{ __html: project.content }}
                />
              ) : null}

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2f9948] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-[#2f9948]/20 transition hover:-translate-y-0.5 hover:bg-[#248a3f]"
              >
                Discuss Your Project
                <ArrowRight size={16} />
              </Link>
            </div>

            <aside className="lg:sticky lg:top-32 lg:self-start">
              <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg">
                <div className="border-b border-slate-100 bg-gradient-to-r from-[#2f9948] to-[#38a854] px-5 py-4">
                  <h3 className="flex items-center gap-2 text-base font-bold text-white">
                    <Target size={18} />
                    All Projects
                  </h3>
                </div>
                <div className="p-3">
                  {all.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/projects/${item.slug}`}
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
                        <span className="line-clamp-1">{item.title}</span>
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
