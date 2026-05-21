"use client";

import { useState } from "react";
import { ChevronUp, Globe2, Mail, MapPin, Phone, Smartphone } from "lucide-react";

const defaultOffices = [
  {
    id: 1,
    title: "Bangladesh",
    address:
      "Bangladesh Office: Mahtab Center (10th Floor), 177, Shahid Syed Nazrul Islam Avenue, Bijoy Nagar, Dhaka-1000, Bangladesh",
    phone: "+88 01799478578",
    phoneTel: "tel:+8801799478578",
    mobile: "+88 01788997723",
    mobileTel: "tel:+8801788997723",
    email: "ceo@accolade-cert.com",
    emailHref: "mailto:ceo@accolade-cert.com",
    website: "https://accolade-cert.com",
    websiteHref: "https://accolade-cert.com",
  },
];

function ContactRow({ href, icon: Icon, label }) {
  if (!label) {
    return null;
  }

  const content = (
    <>
      <Icon size={18} className="shrink-0 text-[#2f9948]" />
      <span className="text-[#2f9948]">|</span>
      <span>{label}</span>
    </>
  );

  const className =
    "flex items-center gap-3 border-b border-slate-800 bg-white px-5 py-3 text-slate-800 shadow-sm transition hover:text-[#f39c12]";

  if (href) {
    return (
      <a
        href={href}
        className={className}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return <div className={className}>{content}</div>;
}

function OfficePanel({ office, open, onToggle }) {
  return (
    <div className="max-w-md">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center justify-between border border-slate-300 bg-white px-5 py-3 text-left text-lg text-slate-800 transition hover:border-[#2f9948]/45 hover:bg-[#f6fbf8]"
        aria-expanded={open}
      >
        <span className="flex items-center gap-3">
          <span className="relative inline-flex h-3.5 w-5 items-center justify-center bg-[#006a4e]">
            <span className="h-2 w-2 rounded-full bg-[#f42a41]" />
          </span>
          {office.title}
        </span>
        <ChevronUp
          size={18}
          className={`text-slate-700 transition-transform duration-200 ${
            open ? "" : "rotate-180"
          }`}
        />
      </button>

      {open && (
        <div className="border-x border-b border-slate-300 bg-white px-5 py-5">
          <div className="flex items-start gap-2 text-[#2f9948]">
            <MapPin size={19} className="mt-0.5 shrink-0" />
            <span className="font-semibold text-slate-800">Address:</span>
          </div>

          <p className="mt-5 text-sm leading-7 text-slate-800">{office.address}</p>

          <div className="mt-5 space-y-3">
            <ContactRow href={office.phoneTel} icon={Phone} label={office.phone} />
            <ContactRow href={office.mobileTel} icon={Smartphone} label={office.mobile} />
            <ContactRow href={office.emailHref} icon={Mail} label={office.email} />
            <ContactRow href={office.websiteHref} icon={Globe2} label={office.website} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function ContactAddress({
  sectionTitle = "Our Address",
  offices = defaultOffices,
}) {
  const [openIds, setOpenIds] = useState(() =>
    offices.length > 0 ? [offices[0].id] : []
  );

  const toggleOffice = (id) => {
    setOpenIds((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id]
    );
  };

  if (offices.length === 0) {
    return null;
  }

  return (
    <div>
      <h2 className="mb-8 text-3xl font-extrabold text-slate-800">{sectionTitle}</h2>

      <div className="space-y-0">
        {offices.map((office) => (
          <OfficePanel
            key={office.id}
            office={office}
            open={openIds.includes(office.id)}
            onToggle={() => toggleOffice(office.id)}
          />
        ))}
      </div>
    </div>
  );
}
