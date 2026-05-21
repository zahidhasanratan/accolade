"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchContactCaptcha, submitContactForm } from "@/lib/api";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  message: "",
  captcha_answer: "",
};

const fieldClass =
  "w-full border border-slate-200 px-5 py-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#2f9948] focus:ring-2 focus:ring-[#2f9948]/10";

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [captcha, setCaptcha] = useState({ token: "", question: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadCaptcha = useCallback(async () => {
    const data = await fetchContactCaptcha();
    setCaptcha(data);
    setForm((prev) => ({ ...prev, captcha_answer: "" }));
  }, []);

  useEffect(() => {
    loadCaptcha();
  }, [loadCaptcha]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess("");
    setErrors({});

    const result = await submitContactForm({
      ...form,
      captcha_token: captcha.token,
      captcha_answer: Number(form.captcha_answer),
    });

    setSubmitting(false);

    if (result.ok) {
      setSuccess(result.message);
      setForm(initialForm);
      await loadCaptcha();
      return;
    }

    setErrors(result.errors || {});
    if (result.errors?.captcha_answer) {
      await loadCaptcha();
    }
  };

  const errorText = (field) =>
    errors[field]?.[0] ? (
      <p className="mt-1 text-xs text-red-600">{errors[field][0]}</p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {success && (
        <div className="border border-[#2f9948]/30 bg-[#f0faf3] px-4 py-3 text-sm text-[#257c3a]">
          {success}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <input
            type="text"
            name="name"
            placeholder="Username"
            className={fieldClass}
            value={form.name}
            onChange={handleChange}
            required
          />
          {errorText("name")}
        </div>

        <div>
          <input
            type="email"
            name="email"
            placeholder="Email"
            className={fieldClass}
            value={form.email}
            onChange={handleChange}
            required
          />
          {errorText("email")}
        </div>
      </div>

      <div>
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          className={fieldClass}
          value={form.phone}
          onChange={handleChange}
        />
        {errorText("phone")}
      </div>

      <div>
        <textarea
          name="message"
          placeholder="Message"
          rows={7}
          className={`${fieldClass} resize-none`}
          value={form.message}
          onChange={handleChange}
          required
        />
        {errorText("message")}
      </div>

      <div className="rounded border border-slate-200 bg-slate-50/80 px-4 py-4">
        <label htmlFor="captcha_answer" className="mb-2 block text-sm font-semibold text-slate-700">
          Security check: What is {captcha.question || "…"}?
        </label>
        <div className="flex flex-wrap items-start gap-3">
          <input
            type="number"
            id="captcha_answer"
            name="captcha_answer"
            inputMode="numeric"
            placeholder="Your answer"
            className="max-w-[140px] border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-[#2f9948] focus:ring-2 focus:ring-[#2f9948]/10"
            value={form.captcha_answer}
            onChange={handleChange}
            required
          />
          <button
            type="button"
            onClick={loadCaptcha}
            className="cursor-pointer border border-slate-300 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600 transition hover:border-[#2f9948] hover:text-[#2f9948]"
          >
            New question
          </button>
        </div>
        {errorText("captcha_answer")}
      </div>

      <button
        type="submit"
        disabled={submitting || !captcha.token}
        className="cursor-pointer bg-[#2f9948] px-9 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#257c3a] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
