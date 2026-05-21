"use client";

import Image from "next/image";
import { ArrowUp, MessageCircle } from "lucide-react";
import { defaultHomeFooter } from "@/lib/api";
import {
  resolveFooterLinkIcon,
  resolveFooterSocialIcon,
} from "@/lib/footerIcons";

function FooterLinkColumn({ title, links, variant = "link" }) {
  return (
    <div>
      <h4 className="border-b border-white/20 pb-2 text-xs font-bold uppercase tracking-[0.13em] text-white">
        {title}
      </h4>
      <div className="mt-3 space-y-2 text-sm">
        {links.map((item) => {
          if (variant === "social") {
            const Icon = resolveFooterSocialIcon(item.socialNetwork);
            return (
              <a
                key={item.id || item.label}
                href={item.url || "#"}
                className="flex items-center gap-2 text-slate-200 transition hover:text-[#f39c12]"
                target={item.url?.startsWith("http") ? "_blank" : undefined}
                rel={item.url?.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                <Icon className="h-[14px] w-[14px] text-[#2f9948]" />
                {item.label}
              </a>
            );
          }

          const Icon = resolveFooterLinkIcon(item.icon);
          return (
            <a
              key={item.id || item.label}
              href={item.url || "#"}
              className="flex items-center gap-2 text-slate-200 transition hover:text-[#f39c12]"
            >
              <Icon size={15} className="text-[#2f9948]" />
              {item.label}
            </a>
          );
        })}
      </div>
    </div>
  );
}

export default function Footer({ data = defaultHomeFooter }) {
  const footer = data ?? defaultHomeFooter;

  const handleScrollToTop = () => {
    if (typeof window === "undefined") return;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#f39c12]/35 bg-[#24303a] px-4 pb-5 pt-10 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(243,156,18,0.13),transparent_40%),radial-gradient(circle_at_top_right,rgba(47,153,72,0.15),transparent_38%)]" />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <div className="inline-flex rounded-xl border border-white/20 bg-white/5 p-2">
              <Image
                src="/logo.png"
                alt="Accolade Certifications logo"
                width={128}
                height={64}
                className="h-16 w-auto"
              />
            </div>
            <p className="mt-4 max-w-[240px] text-sm text-slate-300">
              {footer.aboutText}
            </p>
          </div>

          <FooterLinkColumn
            title={footer.columns.social.title}
            links={footer.columns.social.links}
            variant="social"
          />
          <FooterLinkColumn
            title={footer.columns.work.title}
            links={footer.columns.work.links}
          />
          <FooterLinkColumn
            title={footer.columns.resources.title}
            links={footer.columns.resources.links}
          />
          <FooterLinkColumn
            title={footer.columns.support.title}
            links={footer.columns.support.links}
          />
        </div>

        <div className="mt-7 flex justify-center border-t border-white/15 pt-5 md:justify-end">
          <a
            href={footer.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2f9948] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#25773a] md:w-auto"
          >
            <MessageCircle size={16} />
            {footer.whatsapp.label}
          </a>
        </div>

        <div className="mt-5 border-t border-white/15 pt-4 text-xs text-slate-300">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>{footer.copyright}</p>
            <div className="flex items-center justify-center gap-4 sm:justify-end">
              <p className="text-center sm:text-right">
                {footer.credit.label}{" "}
                <span className="font-medium tracking-wide text-white">
                  {footer.credit.name}
                </span>
              </p>
              <button
                type="button"
                onClick={handleScrollToTop}
                aria-label="Scroll to top"
                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#f39c12] bg-[#f39c12] p-2.5 text-white shadow-lg shadow-[#f39c12]/35 transition hover:-translate-y-0.5 hover:bg-[#de8d0f] hover:shadow-xl hover:shadow-[#f39c12]/40"
              >
                <ArrowUp size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
