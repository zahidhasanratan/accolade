import InnerBanner from "@/components/InnerBanner";
import { fetchHomeAbout } from "@/lib/api";

export async function generateMetadata() {
  const about = await fetchHomeAbout();

  return {
    title: `${about.heading} - Accolade Certifications`,
  };
}

export default async function About() {
  const about = await fetchHomeAbout();
  const bannerImage = about.image || "/about.jpg";

  return (
    <>
      <InnerBanner
        title={about.heading}
        current={about.badge || "About Us"}
        bannerImage={bannerImage}
        fullWidth
      />

      <div className="w-full px-6 py-14 sm:px-10 lg:px-14 xl:px-16 2xl:px-20">
        <span className="inline-block rounded-full bg-[#f39c12]/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#f39c12]">
          {about.badge}
        </span>
        <h2 className="mt-4 text-2xl font-extrabold uppercase tracking-[0.08em] text-slate-800 md:text-3xl">
          {about.heading}
        </h2>
        <span className="mt-3 block h-[2px] w-24 bg-[#f39c12]/55" />

        {about.content ? (
          <div
            className="cms-html mt-8 w-full text-slate-700"
            dangerouslySetInnerHTML={{ __html: about.content }}
          />
        ) : (
          <p className="mt-8 w-full text-slate-600">{about.excerpt}</p>
        )}
      </div>
    </>
  );
}
