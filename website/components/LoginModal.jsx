"use client";

import { useEffect, useId, useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";

export default function LoginModal({
  open,
  onClose,
  initialView = "login",
  onLogin,
  onRegister,
  bookingHint = false,
}) {
  const titleId = useId();
  const [view, setView] = useState(initialView);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [loginForm, setLoginForm] = useState({ identifier: "", password: "", remember: false });
  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  useEffect(() => {
    if (!open) {
      setShowPassword(false);
      setErrors({});
      return undefined;
    }

    setView(initialView);
    setShowPassword(false);
    setErrors({});

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, initialView]);

  if (!open) return null;

  const errorText = (field) =>
    errors[field]?.[0] ? (
      <p className="mt-1 text-xs text-red-600">{errors[field][0]}</p>
    ) : null;

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});

    const result = await onLogin({
      identifier: loginForm.identifier,
      password: loginForm.password,
      remember: loginForm.remember,
    });

    setSubmitting(false);

    if (!result.ok) {
      setErrors(result.errors || {});
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});

    const result = await onRegister(registerForm);

    setSubmitting(false);

    if (!result.ok) {
      setErrors(result.errors || {});
    }
  };

  const inputClass =
    "w-full rounded border border-slate-300 bg-slate-100/80 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[#f39c12] focus:bg-white focus:ring-2 focus:ring-[#f39c12]/20";

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      role="presentation"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-slate-900/55 backdrop-blur-[2px]" aria-hidden />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 w-full max-w-md rounded-lg bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          aria-label="Close"
        >
          <X size={18} strokeWidth={2.25} />
        </button>

        {bookingHint && (
          <p className="mb-4 rounded-md border border-[#008b3e]/20 bg-[#f6fbf8] px-3 py-2 text-xs leading-5 text-[#257c3a]">
            Please log in or register to continue with your training booking.
          </p>
        )}

        {view === "login" ? (
          <>
            <h2 id={titleId} className="pr-8 text-lg font-bold text-slate-800">
              Log In
            </h2>

            <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="login-identifier" className="mb-1.5 block text-sm text-slate-700">
                  Username or Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="login-identifier"
                  type="text"
                  required
                  autoComplete="username"
                  className={inputClass}
                  value={loginForm.identifier}
                  onChange={(e) => setLoginForm((prev) => ({ ...prev, identifier: e.target.value }))}
                />
                {errorText("identifier")}
              </div>

              <div>
                <label htmlFor="login-password" className="mb-1.5 block text-sm text-slate-700">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  id="login-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  className={inputClass}
                  value={loginForm.password}
                  onChange={(e) => setLoginForm((prev) => ({ ...prev, password: e.target.value }))}
                />
                {errorText("password")}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300 text-[#f39c12] focus:ring-[#f39c12]"
                    checked={loginForm.remember}
                    onChange={(e) => setLoginForm((prev) => ({ ...prev, remember: e.target.checked }))}
                  />
                  Remember Me
                </label>
                <button
                  type="button"
                  className="cursor-pointer text-sm font-medium text-[#f39c12] transition hover:text-[#de8d0f]"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 w-full cursor-pointer rounded bg-[#f39c12] py-3 text-sm font-bold text-white transition hover:bg-[#de8d0f] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Logging in…" : "Log In"}
              </button>

              <p className="pt-2 text-center text-sm text-slate-600">
                <button
                  type="button"
                  onClick={() => {
                    setView("register");
                    setErrors({});
                  }}
                  className="cursor-pointer font-semibold text-[#f39c12] underline-offset-2 transition hover:text-[#de8d0f] hover:underline"
                >
                  Registration here
                </button>
              </p>
            </form>
          </>
        ) : (
          <>
            <h2 id={titleId} className="pr-8 text-lg font-bold text-slate-800">
              Registration
            </h2>

            <form onSubmit={handleRegisterSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="register-name" className="mb-1.5 block text-sm text-slate-700">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="register-name"
                  type="text"
                  required
                  autoComplete="name"
                  className={inputClass}
                  value={registerForm.name}
                  onChange={(e) => setRegisterForm((prev) => ({ ...prev, name: e.target.value }))}
                />
                {errorText("name")}
              </div>

              <div>
                <label htmlFor="register-email" className="mb-1.5 block text-sm text-slate-700">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  id="register-email"
                  type="email"
                  required
                  autoComplete="email"
                  className={inputClass}
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm((prev) => ({ ...prev, email: e.target.value }))}
                />
                {errorText("email")}
              </div>

              <div>
                <label htmlFor="register-phone" className="mb-1.5 block text-sm text-slate-700">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  id="register-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  className={inputClass}
                  value={registerForm.phone}
                  onChange={(e) => setRegisterForm((prev) => ({ ...prev, phone: e.target.value }))}
                />
                {errorText("phone")}
              </div>

              <div>
                <label htmlFor="register-password" className="mb-1.5 block text-sm text-slate-700">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    className={`${inputClass} pr-10`}
                    value={registerForm.password}
                    onChange={(e) => setRegisterForm((prev) => ({ ...prev, password: e.target.value }))}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-slate-500 transition hover:text-slate-800"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errorText("password")}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 w-full cursor-pointer rounded bg-[#f39c12] py-3 text-sm font-bold text-white transition hover:bg-[#de8d0f] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Registering…" : "Register"}
              </button>

              <p className="pt-2 text-center text-sm text-slate-600">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setView("login");
                    setShowPassword(false);
                    setErrors({});
                  }}
                  className="cursor-pointer font-semibold text-[#f39c12] underline-offset-2 transition hover:text-[#de8d0f] hover:underline"
                >
                  Log in here
                </button>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
