"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  Award,
  BookOpen,
  LogOut,
  UserRound,
} from "lucide-react";
import InnerBanner from "@/components/InnerBanner";
import { useAuth } from "@/components/AuthProvider";

const navItems = [
  { href: "/dashboard/profile", label: "My Profile", icon: UserRound },
  { href: "/dashboard/courses", label: "My Course", icon: BookOpen },
  { href: "/dashboard/certificates", label: "My Certificate", icon: Award },
];

function navLinkClass(active) {
  return [
    "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition",
    active
      ? "bg-[#2f9948] text-white shadow-md shadow-[#2f9948]/25"
      : "text-slate-700 hover:bg-[#f0faf3] hover:text-[#2f9948]",
  ].join(" ");
}

export default function DashboardShell({ title, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { member, ready, isLoggedIn, logout, openAuthModal } = useAuth();

  useEffect(() => {
    if (!ready) return;
    if (!isLoggedIn) {
      openAuthModal("login", pathname);
      router.replace("/");
    }
  }, [ready, isLoggedIn, openAuthModal, pathname, router]);

  if (!ready || !isLoggedIn) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center px-4 py-20 text-sm text-slate-500">
        Loading your dashboard…
      </div>
    );
  }

  return (
    <>
      <InnerBanner title={title || "Dashboard"} current={title || "Dashboard"} />

      <section className="bg-slate-50 px-4 py-10">
        <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-4 border-b border-slate-100 pb-4">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#f39c12]">
                Member area
              </p>
              <p className="mt-1 truncate text-base font-bold text-slate-800">
                {member?.name}
              </p>
              <p className="truncate text-xs text-slate-500">{member?.email}</p>
            </div>

            <nav className="space-y-1" aria-label="Dashboard">
              {navItems.map(({ href, label, icon: Icon }) => {
                const active = pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <Link key={href} href={href} className={navLinkClass(active)}>
                    <Icon size={18} aria-hidden />
                    {label}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => logout()}
              className="mt-4 flex w-full cursor-pointer items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-[#f39c12] transition hover:border-[#f39c12]/40 hover:bg-[#fff8ee]"
            >
              <LogOut size={18} aria-hidden />
              Logout
            </button>
          </aside>

          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
