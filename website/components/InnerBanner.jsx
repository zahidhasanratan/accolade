import Link from "next/link";
import Image from "next/image";

function isExternalUrl(url) {
  return /^https?:\/\//i.test(url || "");
}

export default function InnerBanner({
  title,
  parent = "Home",
  current = title,
  bannerImage = "/about.jpg",
  fullWidth = false,
}) {
  const innerClass = fullWidth
    ? "relative w-full px-6 sm:px-10 lg:px-14 xl:px-16 2xl:px-20"
    : "relative mx-auto w-full max-w-7xl";
  return (
    <section
      className={`relative overflow-hidden py-12 text-white sm:py-16 ${fullWidth ? "" : "px-4"}`}
    >
      <Image
        src={bannerImage}
        alt=""
        fill
        className="object-cover"
        priority
        unoptimized={isExternalUrl(bannerImage)}
      />
      <div className="absolute inset-0 bg-slate-950/75" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-transparent" />

      <div className={innerClass}>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          {title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-white/90">
          <Link href="/" className="transition hover:text-[#f39c12]">
            {parent}
          </Link>
          <span className="text-[#f39c12]">»</span>
          <span>{current}</span>
        </div>
      </div>
    </section>
  );
}
