"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import HomeSlider from "@/components/HomeSlider";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Quote,
} from "lucide-react";
import { resolveValueIcon } from "@/lib/valueIcons";
import { resolveServiceIcon } from "@/lib/serviceIcons";
import {
  defaultHomeAbout,
  defaultHomeProjects,
  defaultHomeServices,
  defaultHomeTestimonials,
  defaultHomeValues,
} from "@/lib/api";

function isExternalUrl(url) {
  return /^https?:\/\//i.test(url || "");
}

export default function HomePage({
  slides = [],
  homeValues = defaultHomeValues,
  homeAbout = defaultHomeAbout,
  homeServices = defaultHomeServices,
  homeProjects = defaultHomeProjects,
  homeTestimonials = defaultHomeTestimonials,
}) {
  const intro = homeValues?.intro ?? defaultHomeValues.intro;
  const valuesSection = homeValues?.values ?? defaultHomeValues.values;
  const featureItems = valuesSection.items ?? defaultHomeValues.values.items;
  const about = homeAbout ?? defaultHomeAbout;
  const aboutImage = about.image || defaultHomeAbout.image;
  const servicesSection = homeServices?.section ?? defaultHomeServices.section;
  const serviceItems = homeServices?.items ?? defaultHomeServices.items;
  const projectsSection = homeProjects?.section ?? defaultHomeProjects.section;
  const projectItems = homeProjects?.items ?? defaultHomeProjects.items;
  const testimonialsSection =
    homeTestimonials?.section ?? defaultHomeTestimonials.section;
  const testimonialItems =
    homeTestimonials?.items ?? defaultHomeTestimonials.items;

  const [activeFeature, setActiveFeature] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isProjectsPaused, setIsProjectsPaused] = useState(false);
  const projectsTrackRef = useRef(null);
  const heroImage = slides[0]?.image || "/slider/1.jpg";

  const scrollProjects = (direction) => {
    const track = projectsTrackRef.current;
    if (!track) return;
    const amount = Math.max(280, Math.round(track.clientWidth * 0.55));
    track.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  useEffect(() => {
    if (isProjectsPaused) return undefined;
    const track = projectsTrackRef.current;
    if (!track) return undefined;

    const timer = setInterval(() => {
      const amount = Math.max(280, Math.round(track.clientWidth * 0.55));
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 6;
      if (atEnd) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: amount, behavior: "smooth" });
      }
    }, 3800);

    return () => clearInterval(timer);
  }, [isProjectsPaused]);

  const testimonialCount = testimonialItems.length;

  useEffect(() => {
    if (testimonialCount <= 1) return undefined;

    const timer = setInterval(() => {
      setActiveTestimonial((prev) =>
        prev === testimonialCount - 1 ? 0 : prev + 1
      );
    }, 3600);

    return () => clearInterval(timer);
  }, [testimonialCount]);

  const visibleTestimonials = useMemo(() => {
    if (testimonialCount === 0) {
      return [];
    }

    if (testimonialCount === 1) {
      return [testimonialItems[0]];
    }

    return [
      testimonialItems[activeTestimonial],
      testimonialItems[(activeTestimonial + 1) % testimonialCount],
    ];
  }, [activeTestimonial, testimonialCount, testimonialItems]);

  return (
    <main className="min-w-0 overflow-x-hidden">
      <HomeSlider slides={slides} />

      <section className="bg-white px-4 py-12">
        
        <div className="mx-auto w-full max-w-7xl text-center">
          <div className="mx-auto mb-3 flex w-fit items-center gap-3">
            <span className="h-[2px] w-10 bg-[#f39c12]/55" />
            <span className="rounded-full bg-[#f39c12]/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f39c12]">
              {intro.badge}
            </span>
            <span className="h-[2px] w-10 bg-[#f39c12]/55" />
          </div>
          <h2 className="text-lg font-extrabold uppercase tracking-[0.14em] text-slate-800 md:text-[21px]">
            {intro.heading}
          </h2>
          <p className="mx-auto mt-4 text-slate-600">{intro.description}</p>
        </div>
      </section>

      <section className="bg-gradient-to-b from-[#eef7f1] to-[#f8fafc] px-4 py-14">
        <div className="mx-auto w-full max-w-7xl">
          <motion.h3
            className="mx-auto w-fit text-center"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <span className="mb-2 block text-[9px] font-bold uppercase tracking-[0.22em] text-[#f39c12] sm:text-xs">
              {valuesSection.eyebrow}
            </span>
            <span className="text-base font-extrabold uppercase tracking-[0.12em] text-slate-800 sm:text-2xl md:text-3xl">
              {valuesSection.heading}
            </span>
            <span className="mx-auto mt-3 block h-[3px] w-24 rounded-full bg-gradient-to-r from-[#f39c12] to-[#2f9948]" />
          </motion.h3>

          
          <div className="relative mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-12 sm:gap-y-10 lg:grid-cols-5">
            <div className="pointer-events-none absolute left-0 right-0 top-[36px] hidden h-[2px] bg-gradient-to-r from-[#2f9948]/10 via-[#2f9948]/60 to-[#2f9948]/10 lg:block" />
            {featureItems.map((item, index) => {
              const Icon = resolveValueIcon(item.icon);
              return (
                <motion.div
                  key={item.id ?? `${item.title}-${index}`}
                  className="group relative flex flex-col items-center text-center"
                  onHoverStart={() => setActiveFeature(index)}
                  onFocus={() => setActiveFeature(index)}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -4 }}
                >
                  <motion.span
                    className="absolute top-[2px] h-[72px] w-[72px] rounded-full bg-[#2f9948]/30 blur-xl"
                    initial={false}
                    animate={
                      activeFeature === index
                        ? { opacity: [0.35, 0.75, 0.35], scale: [0.95, 1.2, 0.95] }
                        : { opacity: 0.22, scale: 1 }
                    }
                    transition={{
                      duration: activeFeature === index ? 1.8 : 0.3,
                      repeat: activeFeature === index ? Infinity : 0,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.div
                    className="z-10 flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 border-[#2f9948]/30 bg-white text-[#2f9948] shadow-lg shadow-[#2f9948]/15"
                    animate={
                      activeFeature === index
                        ? { borderColor: "rgba(47,153,72,0.6)", y: -2 }
                        : { borderColor: "rgba(47,153,72,0.3)", y: 0 }
                    }
                    whileHover={{ scale: 1.08, rotate: -4 }}
                    transition={{ type: "spring", stiffness: 280, damping: 16 }}
                  >
                    <Icon size={34} strokeWidth={2.3} />
                  </motion.div>
                  <motion.h4
                    className="mt-3 text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#f39c12] sm:mt-4 sm:text-sm"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                  >
                    {item.title}
                  </motion.h4>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white to-[#fff8ee] px-4 py-16">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <span className="inline-block rounded-full bg-[#f39c12]/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#f39c12]">
              {about.badge}
            </span>
            <h3 className="mt-3 text-lg font-extrabold uppercase tracking-[0.13em] text-slate-800 md:text-xl">
              {about.heading}
            </h3>
            <span className="mt-2 block h-[2px] w-24 bg-[#f39c12]/55" />
            <p className="mt-4 text-justify text-sm leading-6 text-slate-700">
              {about.excerpt}
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded bg-[#f39c12] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-[#de8d0f]"
            >
              {about.buttonText}
              <ArrowRight size={14} />
            </Link>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            
            <div className="relative rounded-md border-[4px] border-[#f39c12] bg-white p-2 shadow-xl">
              <Image
                src={aboutImage}
                alt={about.heading}
                width={600}
                height={400}
                className="h-full min-h-[300px] w-full rounded-sm object-cover"
                unoptimized={isExternalUrl(aboutImage)}
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white px-4 py-16">
        <div className="mx-auto w-full max-w-7xl">
          <motion.h3
            className="mx-auto mb-8 w-fit text-center"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span className="mb-2 block rounded-full bg-[#f39c12]/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f39c12]">
              {servicesSection.eyebrow}
            </span>
            <span className="text-xl font-extrabold uppercase tracking-[0.14em] text-slate-800 md:text-2xl">
              {servicesSection.heading}
            </span>
          </motion.h3>

          <div className="grid gap-5 md:grid-cols-3">
            {serviceItems.map((service, index) => {
              const Icon = resolveServiceIcon(service.icon);
              return (
                <motion.article
                  key={service.slug || service.id}
                  className="group relative overflow-hidden rounded-xl border border-[#f39c12]/25 bg-gradient-to-b from-[#fffdfa] to-white p-6 text-center shadow-lg shadow-[#f39c12]/10"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <div className="mb-4 flex items-center justify-center gap-3 text-[#f39c12]">
                    
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f39c12]/15 ring-1 ring-[#f39c12]/30">
                      <Icon size={22} strokeWidth={2.2} />
                    </div>
                    <h4 className="text-lg font-extrabold uppercase tracking-wide">
                      {service.title}
                    </h4>
                  </div>
                  <p className="mx-auto min-h-[74px] max-w-xs text-sm text-slate-600">
                    {service.excerpt}
                  </p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded bg-[#f39c12] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#2f9948]"
                  >
                    <ArrowRight size={14} />
                    {service.buttonText || "Read More"}
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#050a0d] px-4 py-16 text-white">
        <div className="pointer-events-none absolute inset-0">
          <Image src={heroImage} alt="" fill className="object-cover opacity-20" unoptimized />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020406]/95 via-[#07131a]/90 to-[#020406]/95" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl">
          
          <div className="mb-8 flex items-center justify-between gap-3">
            <div>
              <span className="inline-block rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8fe2a6]">
                {projectsSection.eyebrow}
              </span>
              <h3 className="mt-3 text-2xl font-extrabold uppercase tracking-[0.1em] md:text-3xl">
                {projectsSection.heading}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => scrollProjects(-1)} aria-label="Scroll projects left" className="rounded border border-[#2f9948]/60 bg-black/30 p-2.5">
                <ChevronLeft size={18} />
              </button>
              <button type="button" onClick={() => scrollProjects(1)} aria-label="Scroll projects right" className="rounded border border-[#2f9948]/60 bg-black/30 p-2.5">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div
            ref={projectsTrackRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
            onMouseEnter={() => setIsProjectsPaused(true)}
            onMouseLeave={() => setIsProjectsPaused(false)}
          >
            {projectItems.map((project, index) => (
              <motion.article
                key={project.slug || project.id || index}
                className="group relative min-w-[260px] flex-1 snap-start overflow-hidden rounded-xl border border-white/10 bg-white/5 md:min-w-[300px]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <Link href={`/projects/${project.slug}`}>
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      unoptimized={isExternalUrl(project.image)}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000]/90 via-[#00120a]/55 to-transparent" />
                  
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    {project.category ? (
                      <span className="mb-2 inline-block rounded bg-[#f39c12]/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                        {project.category}
                      </span>
                    ) : null}
                    <h4 className="text-base font-bold uppercase text-white">
                      {project.title}
                    </h4>
                    <p className="mt-2 text-sm text-slate-200/95">
                      {project.excerpt}
                    </p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        
        </div>
      </section>

      <section className="bg-gradient-to-b from-[#f8fbf9] to-white px-4 py-16">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-8 flex items-center justify-between gap-3">
            <div>
              <span className="inline-block rounded-full bg-[#2f9948]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2f9948]">
                {testimonialsSection.eyebrow}
              </span>
              <h3 className="mt-3 text-2xl font-extrabold uppercase tracking-[0.08em] text-slate-800 md:text-3xl">
                {testimonialsSection.heading}
              </h3>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`testimonial-${activeTestimonial}`}
              className="grid gap-5 md:grid-cols-2"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {visibleTestimonials.map((testimonial, index) => (
                <motion.article
                  key={testimonial.slug || testimonial.id || index}
                  className={`${index === 1 ? "hidden md:block" : ""} relative overflow-hidden rounded-2xl border border-[#2f9948]/25 bg-white p-6 shadow-xl`}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      width={56}
                      height={56}
                      className="h-14 w-14 rounded-full object-cover"
                      unoptimized={isExternalUrl(testimonial.image)}
                    />
                    <div>
                      <h4 className="text-base font-bold text-slate-800">{testimonial.name}</h4>
                      <p className="text-xs font-semibold text-[#2f9948]">{testimonial.designation}</p>
                    </div>
                    <Quote size={16} className="ml-auto text-[#2f9948]" />
                  </div>
                  <p className="text-sm leading-7 text-slate-600">
                    &ldquo;{testimonial.excerpt}&rdquo;
                  </p>
                  {testimonial.hasMore ? (
                    <Link
                      href={`/testimonials/${testimonial.slug}`}
                      className="mt-4 inline-flex text-xs font-bold uppercase tracking-wide text-[#2f9948] transition hover:text-[#248a3f]"
                    >
                      Read more
                    </Link>
                  ) : null}
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}
