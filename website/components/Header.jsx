"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  ChevronDown,
  Search,
  Phone,
  Mail,
  ShieldCheck,
  LogIn,
  Menu,
  X,
} from "lucide-react";
import { DesktopAccountActions, MobileAccountActions } from "@/components/AccountActions";
import SiteSearch from "@/components/SiteSearch";
import { useAuth } from "@/components/AuthProvider";
import { normalizeMenus } from "@/lib/api";

const PHONE_RAW = "+8801799478578";
const PHONE_DISPLAY = "+880 1799 478 578";
const EMAIL = "ceo@accolade-cert.com";

function SocialFb({ className = "h-[15px] w-[15px]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073C24 5.446 18.627 0 12 0S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function SocialLinkedIn({ className = "h-[15px] w-[15px]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.026-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function SocialYouTube({ className = "h-[15px] w-[15px]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.7V8.3L16 12l-6.4 3.7z" />
    </svg>
  );
}

const socialLinks = [
  { Icon: SocialFb, label: "Facebook", href: "https://www.facebook.com/" },
  { Icon: SocialLinkedIn, label: "LinkedIn", href: "https://www.linkedin.com/" },
  { Icon: SocialYouTube, label: "YouTube", href: "https://www.youtube.com/" },
];

const TOP_BAR_HIDE_START_PX = 20;
const SCROLL_DELTA_MIN = 2;
const TOGGLE_DISTANCE_PX = 24;

const mobileLoginButtonClass =
  "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-full border border-[#2f9948]/35 bg-white px-2.5 text-[9px] font-semibold uppercase leading-none tracking-wide text-[#2f9948] shadow-sm transition hover:border-[#2f9948] hover:bg-[#f0faf3] active:scale-[0.98] sm:px-3 sm:text-[10px]";

const mobileRegisterButtonClass =
  "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-[#e88a12] via-[#f39c12] to-[#de8d0f] px-2.5 text-[9px] font-bold uppercase leading-none tracking-wide text-white shadow-md shadow-[#f39c12]/30 transition hover:brightness-105 active:scale-[0.98] sm:px-3 sm:text-[10px]";

const mobileMenuButtonClass =
  "inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#f39c12]/25 bg-[#fff8ee] text-[#f39c12] shadow-sm transition hover:border-[#f39c12]/50 hover:bg-[#f39c12] hover:text-white";

function NavLink({ href, target, className, children, onClick }) {
  const isExternal = /^https?:\/\//i.test(href);

  if (isExternal || target === "_blank") {
    return (
      <a
        href={href}
        target={target === "_blank" ? "_blank" : undefined}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className={className}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

function hasMenuChildren(menu) {
  return Array.isArray(menu?.children) && menu.children.length > 0;
}

const desktopMainLinkClass =
  "flex items-center gap-1 whitespace-nowrap rounded-sm px-2 py-3 uppercase tracking-[0.06em] transition-all duration-200 hover:bg-[#f39c12] hover:text-white group-hover:bg-[#f39c12] group-hover:text-white xl:px-3";

const desktopSubLinkClass =
  "block px-4 py-2.5 text-[13px] font-normal capitalize text-slate-800 transition hover:bg-[#fff7ec] hover:text-[#d97f00]";

function DesktopNavChild({ menu }) {
  return (
    <li>
      <NavLink href={menu.to} target={menu.target} className={desktopSubLinkClass}>
        {menu.label}
      </NavLink>
    </li>
  );
}

function DesktopNavSub({ menu, parentKey }) {
  const subHasChildren = hasMenuChildren(menu);

  return (
    <li className={subHasChildren ? "group/sub relative has-sub" : "relative"}>
      <NavLink href={menu.to} target={menu.target} className={desktopSubLinkClass}>
        {menu.label}
      </NavLink>
      {subHasChildren && (
        <ul className="invisible absolute left-full top-0 z-50 min-w-[240px] border border-slate-100 bg-white py-2 opacity-0 shadow-xl shadow-black/10 transition-all duration-200 group-hover/sub:visible group-hover/sub:opacity-100">
          {menu.children.map((childMenu) => (
            <DesktopNavChild key={`${parentKey}-${childMenu.id ?? childMenu.label}`} menu={childMenu} />
          ))}
        </ul>
      )}
    </li>
  );
}

function DesktopNavMain({ menu }) {
  const mainHasChildren = hasMenuChildren(menu);

  return (
    <div className={`group relative ${mainHasChildren ? "has-sub" : ""}`}>
      <NavLink href={menu.to} target={menu.target} className={desktopMainLinkClass}>
        {menu.label}
        {mainHasChildren && (
          <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180" />
        )}
      </NavLink>
      {mainHasChildren && (
        <ul className="invisible absolute left-0 top-full z-40 min-w-[240px] border border-slate-100 bg-white py-2 opacity-0 shadow-xl shadow-black/10 transition-all duration-200 group-hover:visible group-hover:opacity-100">
          {menu.children.map((subMenu) => (
            <DesktopNavSub
              key={`${menu.id ?? menu.label}-${subMenu.id ?? subMenu.label}`}
              menu={subMenu}
              parentKey={`${menu.label}-${subMenu.label}`}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

function MobileNavChild({ menu, onNavigate }) {
  return (
    <NavLink
      href={menu.to}
      target={menu.target}
      className="block rounded-lg px-3 py-2 text-xs text-slate-600 transition hover:bg-white hover:text-[#f39c12]"
      onClick={onNavigate}
    >
      {menu.label}
    </NavLink>
  );
}

function MobileNavSub({ menu, parentKey, mobileOpenChild, setMobileOpenChild, onNavigate }) {
  const subHasChildren = hasMenuChildren(menu);
  const childKey = `${parentKey}-${menu.label}`;
  const isChildOpen = mobileOpenChild === childKey;

  return (
    <div>
      {subHasChildren ? (
        <button
          type="button"
          className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-[13px] text-slate-700 transition ${
            isChildOpen ? "bg-white text-[#f39c12] shadow-sm" : "hover:bg-white hover:text-[#f39c12]"
          }`}
          onClick={() => setMobileOpenChild(isChildOpen ? null : childKey)}
        >
          <span>{menu.label}</span>
          <ChevronDown size={15} className={`shrink-0 transition-transform duration-200 ${isChildOpen ? "rotate-180" : ""}`} aria-hidden />
        </button>
      ) : (
        <NavLink
          href={menu.to}
          target={menu.target}
          className="block rounded-lg px-3 py-2.5 text-[13px] text-slate-700 transition hover:bg-white hover:text-[#f39c12]"
          onClick={onNavigate}
        >
          {menu.label}
        </NavLink>
      )}
      {subHasChildren && isChildOpen && (
        <div className="ml-3 border-l border-[#f39c12]/30 pl-3">
          {menu.children.map((childMenu) => (
            <MobileNavChild
              key={`${childKey}-${childMenu.id ?? childMenu.label}`}
              menu={childMenu}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function MobileNavMain({ menu, mobileOpenItem, setMobileOpenItem, mobileOpenChild, setMobileOpenChild, onNavigate }) {
  const mainHasChildren = hasMenuChildren(menu);
  const isItemOpen = mobileOpenItem === menu.label;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
      {mainHasChildren ? (
        <button
          type="button"
          className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-[13px] uppercase tracking-[0.08em] transition ${
            isItemOpen ? "bg-[#fff7ec] text-[#f39c12]" : "text-slate-800 hover:bg-slate-50 hover:text-[#f39c12]"
          }`}
          onClick={() => {
            setMobileOpenItem(isItemOpen ? null : menu.label);
            setMobileOpenChild(null);
          }}
        >
          <span>{menu.label}</span>
          <ChevronDown size={16} className={`shrink-0 transition-transform duration-200 ${isItemOpen ? "rotate-180" : ""}`} aria-hidden />
        </button>
      ) : (
        <NavLink
          href={menu.to}
          target={menu.target}
          className="block px-4 py-3 text-[13px] uppercase tracking-[0.08em] text-slate-800 transition hover:bg-slate-50 hover:text-[#f39c12]"
          onClick={onNavigate}
        >
          {menu.label}
        </NavLink>
      )}
      {mainHasChildren && isItemOpen && (
        <div className="border-t border-slate-100 bg-slate-50/70 px-3 py-2">
          {menu.children.map((subMenu) => (
            <MobileNavSub
              key={`${menu.label}-${subMenu.id ?? subMenu.label}`}
              menu={subMenu}
              parentKey={menu.label}
              mobileOpenChild={mobileOpenChild}
              setMobileOpenChild={setMobileOpenChild}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header({ menus }) {
  const pathname = usePathname();
  const mainMenus = normalizeMenus(menus);

  const { isLoggedIn, openAuthModal } = useAuth();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpenItem, setMobileOpenItem] = useState(null);
  const [mobileOpenChild, setMobileOpenChild] = useState(null);
  const [topBarVisible, setTopBarVisible] = useState(true);
  const closeMobileNav = () => setOpen(false);
  const [topBarHeight, setTopBarHeight] = useState(0);
  const [navBarHeight, setNavBarHeight] = useState(0);
  const headerRef = useRef(null);

  const handleOpenAuth = (view = "login") => {
    openAuthModal(view);
    setOpen(false);
    setSearchOpen(false);
  };
  const topBarRef = useRef(null);
  const navBarRef = useRef(null);
  const topBarVisibleRef = useRef(true);
  const lastToggleY = useRef(0);
  const isTicking = useRef(false);
  const lastScrollY = useRef(
    typeof window !== "undefined" ? window.scrollY : 0
  );

  useEffect(() => {
    topBarVisibleRef.current = topBarVisible;
  }, [topBarVisible]);

  useEffect(() => {
    if (!open) {
      setMobileOpenItem(null);
      setMobileOpenChild(null);
    }
  }, [open]);

  useEffect(() => {
    const onScrollFrame = () => {
      const y = Math.max(0, window.scrollY);
      const prev = lastScrollY.current;
      const delta = y - prev;
      lastScrollY.current = y;
      isTicking.current = false;

      if (y <= TOP_BAR_HIDE_START_PX) {
        if (!topBarVisibleRef.current) {
          topBarVisibleRef.current = true;
          setTopBarVisible(true);
        }
        lastToggleY.current = y;
        return;
      }

      if (
        topBarVisibleRef.current &&
        delta > SCROLL_DELTA_MIN &&
        y - lastToggleY.current >= TOGGLE_DISTANCE_PX
      ) {
        topBarVisibleRef.current = false;
        lastToggleY.current = y;
        setTopBarVisible(false);
      } else if (
        !topBarVisibleRef.current &&
        delta < -SCROLL_DELTA_MIN &&
        lastToggleY.current - y >= TOGGLE_DISTANCE_PX
      ) {
        topBarVisibleRef.current = true;
        lastToggleY.current = y;
        setTopBarVisible(true);
      }
    };

    const onScroll = () => {
      if (isTicking.current) return;
      isTicking.current = true;
      window.requestAnimationFrame(onScrollFrame);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useLayoutEffect(() => {
    const topEl = topBarRef.current;
    const navEl = navBarRef.current;
    if (!topEl || !navEl) return undefined;

    const syncHeights = () => {
      setTopBarHeight(topEl.offsetHeight);
      setNavBarHeight(navEl.offsetHeight);
    };

    syncHeights();

    const ro = new ResizeObserver(syncHeights);
    ro.observe(topEl);
    ro.observe(navEl);
    return () => ro.disconnect();
  }, [open]);

  const spacerHeight = navBarHeight + (topBarVisible ? topBarHeight : 0);

  return (
    <>
      <div
        className="w-full shrink-0 transition-[height] duration-300 ease-out motion-reduce:transition-none"
        style={{ height: spacerHeight }}
        aria-hidden
      />
      <header
        ref={headerRef}
        className="fixed left-0 right-0 top-0 z-[100] w-full shadow-md transition-shadow duration-300 ease-out motion-reduce:transition-none"
      >
        <div
          className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] motion-reduce:duration-150 motion-reduce:transition-none ${
            topBarVisible ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="min-h-0 opacity-100 motion-reduce:transition-none">
            <div
              ref={topBarRef}
              className="relative border-b border-white/15 bg-gradient-to-r from-[#c45f0a] via-[#e88a12] to-[#f39c12] text-white"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_100%_0%,rgba(255,255,255,0.12),transparent_50%)]" />
              <div className="relative mx-auto w-full max-w-7xl px-2 py-1.5 sm:px-4 sm:py-2">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1.5 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-x-3 lg:gap-y-2">
                  <div className="flex min-w-0 items-center gap-1.5 overflow-hidden lg:flex-wrap">
                    <a
                      href={`tel:${PHONE_RAW}`}
                      className="group/contact inline-flex max-w-[118px] shrink-0 items-center gap-1 rounded-md bg-black/15 px-1.5 py-1 text-[9px] font-medium ring-1 ring-white/10 duration-300 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:hover:bg-black/28 motion-safe:hover:shadow-md motion-safe:hover:ring-white/30 sm:max-w-none sm:gap-1.5 sm:px-2 sm:text-[11px] lg:text-xs"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/15 duration-300 ease-out motion-safe:group-hover/contact:scale-105 motion-safe:group-hover/contact:bg-white/22 sm:h-6 sm:w-6">
                        <Phone size={11} className="text-white duration-300 motion-safe:group-hover/contact:-rotate-6" strokeWidth={2.25} aria-hidden />
                      </span>
                      <span className="min-w-0 truncate tabular-nums tracking-tight">{PHONE_DISPLAY}</span>
                    </a>

                    <a
                      href={`mailto:${EMAIL}`}
                      className="group/contact inline-flex min-w-0 items-center gap-1 rounded-md bg-black/15 px-1.5 py-1 text-[9px] font-medium ring-1 ring-white/10 duration-300 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:hover:bg-black/28 motion-safe:hover:shadow-md motion-safe:hover:ring-white/30 sm:gap-1.5 sm:px-2 sm:text-[11px] lg:text-xs"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/15 duration-300 ease-out motion-safe:group-hover/contact:scale-105 motion-safe:group-hover/contact:bg-white/22 sm:h-6 sm:w-6">
                        <Mail size={11} className="text-white duration-300 motion-safe:group-hover/contact:-rotate-6" strokeWidth={2.25} aria-hidden />
                      </span>
                      <span className="min-w-0 truncate">{EMAIL}</span>
                    </a>
                  </div>

                  <div className="hidden flex-wrap items-center justify-center gap-2 justify-self-center lg:flex">
                    <Link
                      href="/contact"
                      className="group/verify relative inline-flex h-8 items-center gap-1.5 overflow-hidden rounded-full bg-white px-3.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#2f9948] shadow-sm shadow-black/15 ring-1 ring-black/[0.06] duration-300 ease-out before:absolute before:inset-0 before:origin-left before:bg-gradient-to-r before:from-[#edf8f0] before:via-white before:to-[#f2fbf4] before:opacity-0 before:transition-opacity before:duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:text-[#246f35] motion-safe:hover:shadow-lg motion-safe:hover:shadow-[#2f9948]/20 motion-safe:hover:ring-[#2f9948]/35 motion-safe:hover:before:opacity-100 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <ShieldCheck size={14} className="text-[#2f9948] duration-300 ease-out motion-safe:group-hover/verify:scale-110 motion-safe:group-hover/verify:rotate-[-8deg]" strokeWidth={2.5} aria-hidden />
                        Request for Quote
                      </span>
                    </Link>

                    <DesktopAccountActions />
                  </div>

                  <div className="flex justify-end">
                    <div className="flex shrink-0 items-center gap-0.5 rounded-full bg-black/10 p-0.5 ring-1 ring-white/10" role="list" aria-label="Social media">
                      {socialLinks.map(({ Icon, label, href }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          role="listitem"
                          className="relative flex h-6 w-6 items-center justify-center rounded-full text-white/95 duration-300 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:hover:bg-white motion-safe:hover:text-[#2f9948] motion-safe:hover:shadow-md motion-safe:active:translate-y-0 motion-safe:active:scale-95 sm:h-7 sm:w-7"
                        >
                          <span className="duration-300 ease-out motion-safe:hover:scale-110">
                            <Icon />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          ref={navBarRef}
          className="overflow-visible border-b border-slate-200/70 bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/80"
        >
          <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:gap-4 sm:px-6 sm:py-3 lg:gap-12 lg:px-10 xl:gap-16 xl:px-14 2xl:px-16">
            <Link href="/" className="min-w-0 shrink">
              <Image
                src="/logo.png"
                alt="Accolade Certifications logo"
                width={160}
                height={64}
                className="h-11 w-auto max-w-[130px] sm:h-14 sm:max-w-none lg:h-16"
                priority
              />
            </Link>

            <div
              className={`flex shrink-0 items-center gap-1.5 lg:hidden ${
                searchOpen ? "pointer-events-none opacity-0" : ""
              }`}
            >
              {isLoggedIn ? (
                <Link
                  href="/dashboard/profile"
                  className="inline-flex h-8 items-center gap-1 rounded-full bg-[#2f9948] px-3 text-[9px] font-bold uppercase tracking-wide text-white shadow-sm sm:text-[10px]"
                >
                  Dashboard
                </Link>
              ) : (
                <div
                  className="flex items-center gap-1 rounded-full bg-slate-50/90 p-0.5 ring-1 ring-slate-200/80"
                  role="group"
                  aria-label="Account"
                >
                  <button
                    type="button"
                    onClick={() => handleOpenAuth("login")}
                    className={mobileLoginButtonClass}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenAuth("register")}
                    className={mobileRegisterButtonClass}
                  >
                    Register
                  </button>
                </div>
              )}
              <button
                type="button"
                aria-label="Open search"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#2f9948]/25 bg-[#f0faf3] text-[#2f9948] transition hover:border-[#2f9948]/50 hover:bg-[#2f9948] hover:text-white"
                onClick={() => setSearchOpen(true)}
              >
                <Search size={16} strokeWidth={2.25} />
              </button>
              <button
                type="button"
                aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={open}
                className={mobileMenuButtonClass}
                onClick={() => setOpen((value) => !value)}
              >
                {open ? <X size={18} strokeWidth={2.4} /> : <Menu size={18} strokeWidth={2.4} />}
              </button>
            </div>

            <nav className="relative hidden min-w-0 flex-1 items-center text-[13px] font-semibold text-slate-700 lg:ml-10 lg:flex xl:ml-16 2xl:ml-20">
              <div
                className={`flex min-w-0 flex-1 flex-nowrap items-center justify-end gap-x-3 transition-opacity lg:gap-x-4 xl:gap-x-5 ${
                  searchOpen ? "pointer-events-none opacity-0" : ""
                }`}
              >
                <NavLink
                  href="/"
                  className={`${desktopMainLinkClass} ${
                    pathname === "/" ? "bg-[#f39c12] text-white" : ""
                  }`}
                >
                  Home
                </NavLink>
                {mainMenus.map((mainMenu) => (
                  <DesktopNavMain key={mainMenu.id ?? mainMenu.label} menu={mainMenu} />
                ))}
              </div>
              <div className="relative z-20 ml-2 shrink-0">
                <button
                  type="button"
                  aria-label={searchOpen ? "Close search" : "Open search"}
                  aria-expanded={searchOpen}
                  className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#2f9948] transition hover:bg-[#f0faf3] hover:text-[#f39c12] ${
                    searchOpen ? "pointer-events-none opacity-0" : ""
                  }`}
                  onClick={() => setSearchOpen(true)}
                  tabIndex={searchOpen ? -1 : 0}
                >
                  <Search size={18} strokeWidth={2.25} />
                </button>

              </div>
            </nav>

            <SiteSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
          </div>

          {open && (
            <nav className="border-t border-slate-200 bg-white px-4 py-4 text-sm text-slate-700 shadow-inner lg:hidden">
              <div className="mx-auto max-w-7xl space-y-2">
                <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
                  <NavLink
                    href="/"
                    className={`block px-4 py-3 text-[13px] uppercase tracking-[0.08em] transition ${
                      pathname === "/"
                        ? "bg-[#fff7ec] text-[#f39c12]"
                        : "text-slate-800 hover:bg-slate-50 hover:text-[#f39c12]"
                    }`}
                    onClick={closeMobileNav}
                  >
                    Home
                  </NavLink>
                </div>
                {mainMenus.map((mainMenu) => (
                  <MobileNavMain
                    key={`${mainMenu.id ?? mainMenu.label}-mobile`}
                    menu={mainMenu}
                    mobileOpenItem={mobileOpenItem}
                    setMobileOpenItem={setMobileOpenItem}
                    mobileOpenChild={mobileOpenChild}
                    setMobileOpenChild={setMobileOpenChild}
                    onNavigate={closeMobileNav}
                  />
                ))}

                <MobileAccountActions
                  onNavigate={closeMobileNav}
                  loginClass={`${mobileLoginButtonClass} gap-1.5`}
                  registerClass={mobileRegisterButtonClass}
                />
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
