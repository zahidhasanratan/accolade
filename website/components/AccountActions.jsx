"use client";

import Link from "next/link";
import { LayoutDashboard, LogIn } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";

export function DesktopAccountActions({ onNavigate }) {
  const { member, isLoggedIn, openAuthModal, logout } = useAuth();

  if (isLoggedIn) {
    return (
      <div className="inline-flex h-8 items-center gap-2 rounded-full bg-white/95 px-3 text-[10px] font-semibold text-[#2f9948] shadow-sm ring-1 ring-black/[0.06]">
        <span className="max-w-[100px] truncate">{member?.name}</span>
        <Link
          href="/dashboard/profile"
          onClick={onNavigate}
          className="inline-flex items-center gap-1 uppercase tracking-wide text-[#2f9948] hover:underline"
        >
          <LayoutDashboard size={12} aria-hidden />
          Dashboard
        </Link>
        <button
          type="button"
          onClick={() => logout()}
          className="cursor-pointer uppercase tracking-wide text-[#f39c12] hover:underline"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => openAuthModal("login")}
      className="group/auth relative inline-flex h-8 cursor-pointer items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-[#1a6b32] via-[#2f9948] to-[#38b85a] px-3.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-lg shadow-black/25 ring-2 ring-inset ring-white/40 duration-300 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-xl motion-safe:hover:shadow-[#2f9948]/40 motion-safe:hover:ring-white/70 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white before:absolute before:inset-0 before:bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.25)_50%,transparent_75%)] before:translate-x-[-120%] before:transition-transform before:duration-700 motion-safe:hover:before:translate-x-[120%]"
    >
      <span className="relative z-10 inline-flex items-center gap-1.5">
        <LogIn size={14} className="shrink-0" strokeWidth={2.5} aria-hidden />
        Login / Registration
      </span>
    </button>
  );
}

export function MobileAccountActions({ onNavigate, loginClass, registerClass }) {
  const { isLoggedIn, openAuthModal, logout } = useAuth();

  if (isLoggedIn) {
    return (
      <div className="mt-3 space-y-2">
        <Link
          href="/dashboard/profile"
          onClick={onNavigate}
          className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#2f9948] px-4 text-[10px] font-bold uppercase tracking-wide text-white sm:text-[11px]"
        >
          <LayoutDashboard size={15} aria-hidden />
          Dashboard
        </Link>
        <button
          type="button"
          onClick={() => {
            logout();
            onNavigate?.();
          }}
          className={`${registerClass} h-10 w-full px-4 text-[10px] sm:text-[11px]`}
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="mt-3 grid grid-cols-2 gap-2.5">
      <button
        type="button"
        onClick={() => openAuthModal("login")}
        className={`${loginClass} h-10 w-full px-4 text-[10px] sm:text-[11px]`}
      >
        Login
      </button>
      <button
        type="button"
        onClick={() => openAuthModal("register")}
        className={`${registerClass} h-10 w-full px-4 text-[10px] sm:text-[11px]`}
      >
        Register
      </button>
    </div>
  );
}
