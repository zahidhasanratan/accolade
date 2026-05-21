import { Building2 } from "lucide-react";
import { notFound } from "next/navigation";
import InnerBanner from "@/components/InnerBanner";
import { fetchPage } from "@/lib/api";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = await fetchPage(slug);

  return {
    title: page?.title ? `${page.title} - Accolade Certifications` : "Page",
  };
}

export default async function CmsPage({ params }) {
  const { slug } = await params;
  const page = await fetchPage(slug);

  if (!page?.title) {
    notFound();
  }

  const bannerTitle = page.title;
  const bannerCurrent = page.subTitle || page.title;

  return (
    <>
      <InnerBanner title={bannerTitle} current={bannerCurrent} fullWidth />

      <div className="w-full px-6 py-14 sm:px-10 lg:px-14 xl:px-16 2xl:px-20">
        <h2 className="flex items-center gap-3 text-3xl font-bold text-[#2f9948]">
          <Building2 size={30} />
          <span>{page.title}</span>
        </h2>

        {page.content ? (
          <div
            className="cms-html mt-4 w-full text-slate-600"
            dangerouslySetInnerHTML={{ __html: page.content }}
          />
        ) : page.short ? (
          <p className="mt-4 w-full text-slate-600">{page.short}</p>
        ) : null}
      </div>
    </>
  );
}
