"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";

const fieldClass =
  "w-full border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#2f9948] focus:ring-2 focus:ring-[#2f9948]/10";

const readOnlyClass =
  "w-full border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-500";

export default function ProfileForm() {
  const { member, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    password: "",
    passwordConfirm: "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!member) return;
    setForm({
      name: member.name || "",
      phone: member.phone || "",
      password: "",
      passwordConfirm: "",
    });
  }, [member]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleCancel = () => {
    setEditing(false);
    setErrors({});
    setMessage("");
    setForm({
      name: member?.name || "",
      phone: member?.phone || "",
      password: "",
      passwordConfirm: "",
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setErrors({});

    if (form.password && form.password !== form.passwordConfirm) {
      setErrors({ passwordConfirm: ["Passwords do not match."] });
      return;
    }

    setSubmitting(true);
    const result = await updateProfile({
      name: form.name,
      phone: form.phone,
      password: form.password || undefined,
    });
    setSubmitting(false);

    if (result.ok) {
      setEditing(false);
      setMessage(result.message || "Profile updated successfully.");
      setForm((prev) => ({ ...prev, password: "", passwordConfirm: "" }));
      return;
    }

    if (result.errors) {
      setErrors(result.errors);
    }
    setMessage(result.message || "Unable to update profile.");
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800">My Profile</h2>
          <p className="mt-1 text-sm text-slate-500">
            View and update your account details.
          </p>
        </div>
        {!editing ? (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="cursor-pointer rounded-full bg-[#2f9948] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white shadow-md transition hover:brightness-105"
          >
            Edit profile
          </button>
        ) : null}
      </div>

      {message ? (
        <p
          className={`mb-4 rounded-lg px-4 py-3 text-sm ${
            message.includes("success")
              ? "bg-[#edf8f0] text-[#2f9948]"
              : "bg-red-50 text-red-700"
          }`}
        >
          {message}
        </p>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Full name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              readOnly={!editing}
              className={editing ? fieldClass : readOnlyClass}
            />
            {errors.name?.[0] ? (
              <p className="mt-1 text-xs text-red-600">{errors.name[0]}</p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Phone
            </label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              readOnly={!editing}
              className={editing ? fieldClass : readOnlyClass}
            />
            {errors.phone?.[0] ? (
              <p className="mt-1 text-xs text-red-600">{errors.phone[0]}</p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              value={member?.email || ""}
              readOnly
              className={readOnlyClass}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Username
            </label>
            <input
              value={member?.username || ""}
              readOnly
              className={readOnlyClass}
            />
          </div>
        </div>

        {editing ? (
          <div className="grid gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                New password <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                autoComplete="new-password"
                className={fieldClass}
              />
              {errors.password?.[0] ? (
                <p className="mt-1 text-xs text-red-600">{errors.password[0]}</p>
              ) : null}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Confirm new password
              </label>
              <input
                type="password"
                name="passwordConfirm"
                value={form.passwordConfirm}
                onChange={handleChange}
                autoComplete="new-password"
                className={fieldClass}
              />
              {errors.passwordConfirm?.[0] ? (
                <p className="mt-1 text-xs text-red-600">{errors.passwordConfirm[0]}</p>
              ) : null}
            </div>
          </div>
        ) : null}

        {editing ? (
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="cursor-pointer rounded-full bg-[#2f9948] px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-white shadow-md transition hover:brightness-105 disabled:opacity-60"
            >
              {submitting ? "Saving…" : "Save changes"}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="cursor-pointer rounded-full border border-slate-200 px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        ) : null}
      </form>
    </div>
  );
}
