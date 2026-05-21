"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const sliderImageVariants = {
  enter: (dir) => ({
    x: dir >= 0 ? "6%" : "-6%",
    opacity: 0,
    scale: 1.06,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.05,
      ease: [0.22, 0.61, 0.36, 1],
    },
  },
  exit: (dir) => ({
    x: dir >= 0 ? "-5%" : "5%",
    opacity: 0,
    scale: 1.02,
    transition: {
      duration: 0.95,
      ease: [0.4, 0, 0.2, 1],
    },
  }),
};

const sliderCaptionContainer = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
      when: "beforeChildren",
    },
  },
  exit: {
    opacity: 0,
    y: -14,
    transition: { duration: 0.35, ease: [0.4, 0, 1, 1] },
  },
};

const sliderCaptionReveal = {
  hidden: {
    opacity: 0,
    y: 28,
    scale: 0.985,
    clipPath: "inset(0 0 100% 0)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
};

const sliderCaptionPop = {
  hidden: { opacity: 0, y: 14, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 210, damping: 20 },
  },
};

function isExternalUrl(url) {
  return /^https?:\/\//i.test(url);
}

export default function HomeSlider({ slides = [] }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const items = slides.length > 0 ? slides : [];
  const currentSlide = items[activeSlide];

  const goToPreviousSlide = () => {
    setSlideDirection(-1);
    setActiveSlide((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const goToNextSlide = () => {
    setSlideDirection(1);
    setActiveSlide((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const goToSlideIndex = (index) => {
    if (index === activeSlide) return;
    setSlideDirection(index > activeSlide ? 1 : -1);
    setActiveSlide(index);
  };

  useEffect(() => {
    if (isPaused || items.length <= 1) return undefined;

    const timer = setInterval(() => {
      setSlideDirection(1);
      setActiveSlide((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused, items.length]);

  useEffect(() => {
    if (activeSlide >= items.length && items.length > 0) {
      setActiveSlide(0);
    }
  }, [activeSlide, items.length]);

  if (!currentSlide) {
    return null;
  }

  const ctaHref = currentSlide.ctaUrl || "#";
  const ctaClassName =
    "mt-4 inline-block cursor-pointer rounded-full bg-[#f39c12] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-white shadow-lg shadow-black/25 transition hover:-translate-y-0.5 hover:bg-[#de8d0f] hover:shadow-xl sm:mt-7 sm:px-7 sm:py-2.5 sm:text-sm";

  return (
    <section
      className="relative h-[250px] w-full overflow-hidden text-white sm:h-[320px] md:h-[400px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence mode="wait" custom={slideDirection}>
        <motion.div
          key={activeSlide}
          custom={slideDirection}
          className="absolute inset-0"
          variants={sliderImageVariants}
          initial="enter"
          animate="center"
          exit="exit"
        >
          <Image
            src={currentSlide.image}
            alt={currentSlide.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
            unoptimized={isExternalUrl(currentSlide.image)}
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-slate-900/45" />

      <div className="absolute inset-0 mx-auto flex h-full w-full max-w-7xl items-center justify-center px-3 sm:px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={`caption-${activeSlide}`}
            className="mx-auto max-w-[82%] rounded-xl border border-white/15 bg-black/20 px-4 py-4 text-center backdrop-blur-[2px] sm:max-w-2xl sm:rounded-2xl sm:px-6 sm:py-6 md:max-w-3xl md:px-10 md:py-7"
            variants={sliderCaptionContainer}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {currentSlide.badge ? (
              <motion.span
                className="inline-flex rounded-full border border-[#f39c12]/45 bg-[#f39c12]/20 px-2.5 py-0.5 text-[7px] font-bold uppercase tracking-[0.12em] text-[#ffd38c] sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.16em]"
                variants={sliderCaptionReveal}
              >
                {currentSlide.badge}
              </motion.span>
            ) : null}
            <motion.h1
              className="mt-2 text-base font-extrabold leading-tight sm:mt-3 sm:text-2xl md:text-4xl"
              variants={sliderCaptionReveal}
            >
              {currentSlide.title}
            </motion.h1>
            {currentSlide.subtitle ? (
              <motion.p
                className="mx-auto mt-2 max-w-2xl text-[10px] leading-4 text-slate-100/95 sm:mt-4 sm:text-base md:text-lg"
                variants={sliderCaptionReveal}
              >
                {currentSlide.subtitle}
              </motion.p>
            ) : null}
            <motion.div variants={sliderCaptionPop}>
              {isExternalUrl(ctaHref) ? (
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ctaClassName}
                >
                  {currentSlide.ctaText || "Verification"}
                </a>
              ) : (
                <Link href={ctaHref} className={ctaClassName}>
                  {currentSlide.ctaText || "Verification"}
                </Link>
              )}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {items.length > 1 ? (
        <>
          <button
            type="button"
            onClick={goToPreviousSlide}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-1.5 text-slate-800 shadow transition hover:bg-white sm:left-4 sm:p-2"
          >
            <ChevronLeft className="h-4 w-4 sm:h-6 sm:w-6" />
          </button>
          <button
            type="button"
            onClick={goToNextSlide}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-1.5 text-slate-800 shadow transition hover:bg-white sm:right-4 sm:p-2"
          >
            <ChevronRight className="h-4 w-4 sm:h-6 sm:w-6" />
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 sm:bottom-4 sm:gap-2">
            {items.map((slide, index) => (
              <button
                key={slide.id ?? `${slide.title}-${index}`}
                type="button"
                onClick={() => goToSlideIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-1.5 w-1.5 rounded-full transition sm:h-2.5 sm:w-2.5 ${
                  index === activeSlide ? "bg-[#f39c12]" : "bg-white/70"
                }`}
              />
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}
