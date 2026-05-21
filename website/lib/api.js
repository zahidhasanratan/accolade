import { trainingCourses as defaultTrainingCourses } from "@/data/trainingCourses";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "https://admin.accolade-cert.com";

export const defaultHomeSlides = [
  {
    id: 1,
    badge: "Industry Ready",
    title: "Workplace Safety Mastery",
    subtitle:
      "Build confident teams with practical, standards-aligned training",
    image: "/slider/1.jpg",
    ctaText: "Verification",
    ctaUrl: "/training-certificate-verify",
  },
  {
    id: 2,
    badge: "Professional Training",
    title: "Globally Recognized Learning",
    subtitle:
      "Upskill faster with expert-led programs and real audit scenarios",
    image: "/slider/2.jpg",
    ctaText: "Verification",
    ctaUrl: "/training-certificate-verify",
  },
  {
    id: 3,
    badge: "Certification Excellence",
    title: "Compliance To Competitive Edge",
    subtitle: "Turn certification readiness into measurable business growth",
    image: "/slider/3.jpg",
    ctaText: "Verification",
    ctaUrl: "/certificate-verify",
  },
];

export async function fetchHomeSlider() {
  try {
    const response = await fetch(`${API_BASE}/api/home-slider`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return defaultHomeSlides;
    }

    const data = await response.json();
    const slides = Array.isArray(data?.slides) ? data.slides : [];

    if (slides.length === 0) {
      return defaultHomeSlides;
    }

    return slides.map((slide) => ({
      id: slide.id,
      badge: slide.badge || "",
      title: slide.title || "",
      subtitle: slide.subtitle || "",
      image: slide.image || "/slider/1.jpg",
      ctaText: slide.ctaText || "Verification",
      ctaUrl: slide.ctaUrl || "#",
    }));
  } catch {
    return defaultHomeSlides;
  }
}

export const defaultHomeValues = {
  intro: {
    badge: "Quality Academy",
    heading: "Advancing People and Organizational Performance",
    description:
      "Accolade Certifications empowers individuals and organizations to enhance performance through internationally recognized ISO training and certification.",
  },
  values: {
    eyebrow: "Our Values",
    heading: "Why Professionals Choose Us",
    items: [
      { id: 1, sequence: 1, title: "Integrity", icon: "shield-check" },
      { id: 2, sequence: 2, title: "Core Values", icon: "hand-heart" },
      { id: 3, sequence: 3, title: "Confidentiality", icon: "lock" },
      { id: 4, sequence: 4, title: "Affordable", icon: "banknote" },
      { id: 5, sequence: 5, title: "Honesty", icon: "badge-check" },
    ],
  },
};

export async function fetchHomeValues() {
  try {
    const response = await fetch(`${API_BASE}/api/home-values`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return defaultHomeValues;
    }

    const data = await response.json();

    return {
      intro: {
        badge: data?.intro?.badge || defaultHomeValues.intro.badge,
        heading: data?.intro?.heading || defaultHomeValues.intro.heading,
        description:
          data?.intro?.description || defaultHomeValues.intro.description,
      },
      values: {
        eyebrow: data?.values?.eyebrow || defaultHomeValues.values.eyebrow,
        heading: data?.values?.heading || defaultHomeValues.values.heading,
        items:
          Array.isArray(data?.values?.items) && data.values.items.length > 0
            ? data.values.items
            : defaultHomeValues.values.items,
      },
    };
  } catch {
    return defaultHomeValues;
  }
}

export const defaultHomeAbout = {
  badge: "About Us",
  heading: "Welcome to the Accolade Certifications",
  excerpt:
    "Accolade Certifications is your dedicated partner for global certifications and compliance. Our mission is to offer a range of conformity assessment services, including Management System Certifications/Registration, Inspection, Testing, Calibration, Product Certifications, and Lead Auditor training courses.",
  content: "",
  buttonText: "Read more",
  image: "/about.jpg",
};

export async function fetchHomeAbout() {
  try {
    const response = await fetch(`${API_BASE}/api/home-about`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return defaultHomeAbout;
    }

    const data = await response.json();

    return {
      badge: data?.badge || defaultHomeAbout.badge,
      heading: data?.heading || defaultHomeAbout.heading,
      excerpt: data?.excerpt || defaultHomeAbout.excerpt,
      content: data?.content || defaultHomeAbout.content,
      buttonText: data?.buttonText || defaultHomeAbout.buttonText,
      image: data?.image || defaultHomeAbout.image,
    };
  } catch {
    return defaultHomeAbout;
  }
}

export const defaultHomeServices = {
  section: {
    eyebrow: "Service Portfolio",
    heading: "Our Best Services",
  },
  items: [
    {
      id: 1,
      slug: "training",
      title: "Training",
      excerpt:
        "Not sure where to start? Contact us and speak to our team. We will help you get started in no time.",
      icon: "graduation-cap",
      buttonText: "Read More",
    },
    {
      id: 2,
      slug: "energy-audit",
      title: "Energy Audit",
      excerpt:
        "Save 25% on comprehensive certification courses designed to elevate your career and ensure excellence in your field.",
      icon: "badge-dollar",
      buttonText: "Read More",
    },
    {
      id: 3,
      slug: "certification",
      title: "Certification",
      excerpt:
        "Download our training catalogue and discover how we can support you in achieving your goals.",
      icon: "file-check",
      buttonText: "Read More",
    },
  ],
};

export async function fetchHomeServices() {
  try {
    const response = await fetch(`${API_BASE}/api/home-services`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return defaultHomeServices;
    }

    const data = await response.json();

    return {
      section: {
        eyebrow: data?.section?.eyebrow || defaultHomeServices.section.eyebrow,
        heading: data?.section?.heading || defaultHomeServices.section.heading,
      },
      items:
        Array.isArray(data?.items) && data.items.length > 0
          ? data.items
          : defaultHomeServices.items,
    };
  } catch {
    return defaultHomeServices;
  }
}

export async function fetchHomeService(slug) {
  try {
    const response = await fetch(`${API_BASE}/api/home-services/${slug}`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    if (!data?.service) {
      return null;
    }

    return {
      service: data.service,
      all: Array.isArray(data.all) ? data.all : [],
    };
  } catch {
    return null;
  }
}

const defaultFooterLinks = {
  social: [
    { id: 1, label: "Facebook", url: "#", socialNetwork: "facebook" },
    { id: 2, label: "LinkedIn", url: "#", socialNetwork: "linkedin" },
    { id: 3, label: "YouTube", url: "#", socialNetwork: "youtube" },
  ],
  work: [
    { id: 4, label: "Open Vacancies", url: "#", icon: "briefcase" },
    { id: 5, label: "Become QA Trainer", url: "#", icon: "user-plus" },
    { id: 6, label: "Associate Consultant", url: "#", icon: "users" },
    { id: 7, label: "Become QA Partner", url: "#", icon: "handshake" },
  ],
  resources: [
    { id: 8, label: "Newsletters", url: "#", icon: "mail" },
    { id: 9, label: "Blog", url: "#", icon: "file-text" },
    { id: 10, label: "Downloads", url: "#", icon: "globe" },
    { id: 11, label: "Policies", url: "#", icon: "info" },
  ],
  support: [
    { id: 12, label: "Contact Us", url: "/contact", icon: "headset" },
    { id: 13, label: "Feedback", url: "#", icon: "message-circle" },
    { id: 14, label: "Payment Methods", url: "#", icon: "shield-check" },
    { id: 15, label: "FAQs", url: "#", icon: "info" },
  ],
};

export const defaultHomeFooter = {
  aboutText:
    "Accredited certification, training, and inspection partner focused on quality, compliance, and growth.",
  columns: {
    social: { title: "Stay Connected", links: defaultFooterLinks.social },
    work: { title: "Work With Us", links: defaultFooterLinks.work },
    resources: { title: "Resources", links: defaultFooterLinks.resources },
    support: { title: "Customer Support", links: defaultFooterLinks.support },
  },
  whatsapp: {
    url: "https://wa.me/8801788997723",
    label: "WhatsApp: +8801788997723-25",
  },
  copyright: "Copyright © 2026 Accolade Certifications. All rights reserved.",
  credit: {
    label: "Web Design Company :",
    name: "e- Soft",
  },
};

export async function fetchHomeFooter() {
  try {
    const response = await fetch(`${API_BASE}/api/home-footer`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return defaultHomeFooter;
    }

    const data = await response.json();

    return {
      aboutText: data?.aboutText || defaultHomeFooter.aboutText,
      columns: {
        social: {
          title: data?.columns?.social?.title || defaultHomeFooter.columns.social.title,
          links:
            Array.isArray(data?.columns?.social?.links) &&
            data.columns.social.links.length > 0
              ? data.columns.social.links
              : defaultHomeFooter.columns.social.links,
        },
        work: {
          title: data?.columns?.work?.title || defaultHomeFooter.columns.work.title,
          links:
            Array.isArray(data?.columns?.work?.links) &&
            data.columns.work.links.length > 0
              ? data.columns.work.links
              : defaultHomeFooter.columns.work.links,
        },
        resources: {
          title:
            data?.columns?.resources?.title ||
            defaultHomeFooter.columns.resources.title,
          links:
            Array.isArray(data?.columns?.resources?.links) &&
            data.columns.resources.links.length > 0
              ? data.columns.resources.links
              : defaultHomeFooter.columns.resources.links,
        },
        support: {
          title:
            data?.columns?.support?.title ||
            defaultHomeFooter.columns.support.title,
          links:
            Array.isArray(data?.columns?.support?.links) &&
            data.columns.support.links.length > 0
              ? data.columns.support.links
              : defaultHomeFooter.columns.support.links,
        },
      },
      whatsapp: {
        url: data?.whatsapp?.url || defaultHomeFooter.whatsapp.url,
        label: data?.whatsapp?.label || defaultHomeFooter.whatsapp.label,
      },
      copyright: data?.copyright || defaultHomeFooter.copyright,
      credit: {
        label: data?.credit?.label || defaultHomeFooter.credit.label,
        name: data?.credit?.name || defaultHomeFooter.credit.name,
      },
    };
  } catch {
    return defaultHomeFooter;
  }
}

const defaultMenus = [
  {
    label: "About Us",
    to: "/about",
    children: [
      { label: "About Accolade Certifications", to: "/about" },
      { label: "A Message from the CEO", to: "/about" },
    ],
  },
  {
    slug: "services",
    label: "Services",
    to: "/services/certification",
    children: [
      {
        label: "Certification",
        to: "/services/certification",
        children: [
          { label: "ISO 9001", to: "/services/certification" },
          { label: "ISO 14001", to: "/services/certification" },
          { label: "ISO 45001", to: "/services/certification" },
          { label: "ISO 22000", to: "/services/certification" },
          { label: "ISO 37001", to: "/services/certification" },
          { label: "GMP/HACCP/BRC", to: "/services/certification" },
          { label: "ISO/IEC 27001 (ISMS)", to: "/services/certification" },
        ],
      },
      { label: "Inspection", to: "/services/inspection" },
      { label: "Training", to: "/services/training" },
      { label: "Energy Audit", to: "/services/energy-audit" },
      { label: "Engineering Services", to: "/services/engineering-services" },
      { label: "Testing And Calibration", to: "/services/testing-and-calibration" },
    ],
  },
  { label: "Training Calendar", to: "/training-calendar" },
  {
    label: "Verify Certificate",
    to: "/",
    children: [
      { label: "Company Certificate", to: "/certificate-verify" },
      { label: "Training Certificate", to: "/training-certificate-verify" },
    ],
  },
  { label: "Contact Us", to: "/contact" },
];

function normalizeMenuChildren(children) {
  if (!Array.isArray(children) || children.length === 0) {
    return undefined;
  }

  return children.map((child) => ({
    id: child.id,
    slug: child.slug,
    label: child.label || "",
    to: child.to || "#",
    target: child.target || "_self",
    children: normalizeMenuChildren(child.children),
  }));
}

export function normalizeMenus(items) {
  const list = Array.isArray(items) && items.length > 0 ? items : defaultMenus;

  return list.map((item) => ({
    id: item.id,
    slug: item.slug,
    label: item.label || "",
    to: item.to || "#",
    target: item.target || "_self",
    children: normalizeMenuChildren(item.children),
  }));
}

export async function fetchMenus() {
  try {
    const response = await fetch(`${API_BASE}/api/menus`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return normalizeMenus(defaultMenus);
    }

    const data = await response.json();

    return normalizeMenus(data?.menus);
  } catch {
    return normalizeMenus(defaultMenus);
  }
}

export async function fetchPage(slug) {
  try {
    const response = await fetch(`${API_BASE}/api/pages/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    return {
      title: data?.title || "",
      subTitle: data?.subTitle || "",
      slug: data?.slug || slug,
      short: data?.short || "",
      content: data?.content || "",
      image: data?.image || null,
    };
  } catch {
    return null;
  }
}

export const defaultContactOffices = {
  sectionTitle: "Our Address",
  offices: [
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
  ],
};

function normalizeContactOffice(row) {
  return {
    id: row.id,
    title: row.title || "",
    address: row.address || "",
    phone: row.phone || "",
    phoneTel: row.phoneTel || "",
    mobile: row.mobile || "",
    mobileTel: row.mobileTel || "",
    email: row.email || "",
    emailHref: row.emailHref || "",
    website: row.website || "",
    websiteHref: row.websiteHref || "",
  };
}

export async function fetchContactOffices() {
  try {
    const response = await fetch(`${API_BASE}/api/contact-offices`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return defaultContactOffices;
    }

    const data = await response.json();
    const offices = Array.isArray(data?.offices) ? data.offices : [];

    if (offices.length === 0) {
      return defaultContactOffices;
    }

    return {
      sectionTitle: data?.sectionTitle || defaultContactOffices.sectionTitle,
      offices: offices.map(normalizeContactOffice),
    };
  } catch {
    return defaultContactOffices;
  }
}

export const defaultTrainingRegistrationContact = {
  sectionHeading: "Contact us for more information:",
  whatsapp: "+8801788997723",
  whatsappHref: "https://wa.me/8801788997723",
  emails: "ceo@accolade-cert.com, accolade.cert2@gmail.com",
};

export async function fetchTrainingRegistrationContact() {
  try {
    const response = await fetch(`${API_BASE}/api/training-registration-contact`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return defaultTrainingRegistrationContact;
    }

    const data = await response.json();

    return {
      sectionHeading:
        data?.sectionHeading || defaultTrainingRegistrationContact.sectionHeading,
      whatsapp: data?.whatsapp || defaultTrainingRegistrationContact.whatsapp,
      whatsappHref:
        data?.whatsappHref || defaultTrainingRegistrationContact.whatsappHref,
      emails: data?.emails || defaultTrainingRegistrationContact.emails,
    };
  } catch {
    return defaultTrainingRegistrationContact;
  }
}

export async function fetchContactCaptcha() {
  try {
    const response = await fetch(`${API_BASE}/api/contact/captcha`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return { token: "", question: "" };
    }

    const data = await response.json();

    return {
      token: data?.token || "",
      question: data?.question || "",
    };
  } catch {
    return { token: "", question: "" };
  }
}

function normalizeTrainingCourse(row) {
  return {
    id: row.id ?? row.courseId,
    courseId: row.courseId ?? row.id,
    slug: row.slug,
    title: row.title || "",
    schedule: row.schedule || "",
    duration: row.duration || "",
    method: row.method || row.delivery_method || "",
    fees: row.fees || "",
    language: row.language || "",
    hasMoreDetails: row.hasMoreDetails ?? row.has_more_details ?? true,
    overview: row.overview || "",
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
  };
}

export async function fetchTrainingCourses() {
  try {
    const response = await fetch(`${API_BASE}/api/training-courses`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return defaultTrainingCourses.map(normalizeTrainingCourse);
    }

    const data = await response.json();
    const courses = Array.isArray(data?.courses) ? data.courses : [];

    if (courses.length === 0) {
      return defaultTrainingCourses.map(normalizeTrainingCourse);
    }

    return courses.map(normalizeTrainingCourse);
  } catch {
    return defaultTrainingCourses.map(normalizeTrainingCourse);
  }
}

export async function fetchTrainingCourse(slug) {
  try {
    const response = await fetch(
      `${API_BASE}/api/training-courses/${encodeURIComponent(slug)}`,
      { next: { revalidate: 60 } }
    );

    if (!response.ok) {
      const fallback = defaultTrainingCourses.find((item) => item.slug === slug);
      return fallback ? normalizeTrainingCourse(fallback) : null;
    }

    const data = await response.json();

    if (!data?.course) {
      return null;
    }

    return normalizeTrainingCourse(data.course);
  } catch {
    const fallback = defaultTrainingCourses.find((item) => item.slug === slug);
    return fallback ? normalizeTrainingCourse(fallback) : null;
  }
}

export async function submitContactForm(payload) {
  try {
    const response = await fetch(`${API_BASE}/api/contact`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({}));

    if (response.ok) {
      return {
        ok: true,
        message: data?.message || "Thank you. Your message has been sent successfully.",
      };
    }

    if (response.status === 422) {
      return {
        ok: false,
        errors: data?.errors || {},
      };
    }

    return {
      ok: false,
      errors: {
        message: [data?.message || "Unable to send your message. Please try again."],
      },
    };
  } catch {
    return {
      ok: false,
      errors: {
        message: ["Unable to reach the server. Please try again later."],
      },
    };
  }
}

export const defaultHomeTestimonials = {
  section: {
    eyebrow: "Client Feedback",
    heading: "What Clients Say",
  },
  items: [
    {
      id: 1,
      slug: "md-rakib-hasan",
      name: "Md. Rakib Hasan",
      designation: "Quality Manager, AgroTech Ltd.",
      excerpt:
        "Accolade Certifications made our ISO journey very practical. Their trainers simplified every audit requirement and helped our team gain confidence quickly.",
      hasMore: true,
      image: "/slider/2.jpg",
    },
    {
      id: 2,
      slug: "farzana-rahman",
      name: "Farzana Rahman",
      designation: "HR Lead, Future Skills Group",
      excerpt:
        "The training delivery was clear, engaging, and highly professional. We noticed immediate improvement in team process awareness and documentation discipline.",
      hasMore: true,
      image: "/about.jpg",
    },
    {
      id: 3,
      slug: "engr-m-adnan",
      name: "Engr. M. Adnan",
      designation: "Operations Head, Green Utility Services",
      excerpt:
        "From gap analysis to implementation support, the whole experience was smooth. Their consultants were responsive and outcome-focused throughout the project.",
      hasMore: true,
      image: "/slider/3.jpg",
    },
    {
      id: 4,
      slug: "sabrina-yeasmin",
      name: "Sabrina Yeasmin",
      designation: "Compliance Coordinator, Nova Foods",
      excerpt:
        "Excellent support for our certification readiness. The team provided practical guidance and a realistic roadmap that aligned perfectly with our business goals.",
      hasMore: true,
      image: "/slider/1.jpg",
    },
  ],
};

const testimonialFallbackImages = [
  "/slider/2.jpg",
  "/about.jpg",
  "/slider/3.jpg",
  "/slider/1.jpg",
];

export function testimonialImageWithFallback(image, index = 0) {
  if (image) {
    return image;
  }

  return testimonialFallbackImages[index % testimonialFallbackImages.length];
}

export async function fetchHomeTestimonials() {
  try {
    const response = await fetch(`${API_BASE}/api/home-testimonials`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return defaultHomeTestimonials;
    }

    const data = await response.json();
    const items = Array.isArray(data?.items) ? data.items : [];

    return {
      section: {
        eyebrow: data?.section?.eyebrow || defaultHomeTestimonials.section.eyebrow,
        heading: data?.section?.heading || defaultHomeTestimonials.section.heading,
      },
      items:
        items.length > 0
          ? items.map((item, index) => ({
              ...item,
              image: testimonialImageWithFallback(item.image, index),
            }))
          : defaultHomeTestimonials.items,
    };
  } catch {
    return defaultHomeTestimonials;
  }
}

export async function fetchHomeTestimonial(slug) {
  try {
    const response = await fetch(`${API_BASE}/api/home-testimonials/${slug}`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    if (!data?.testimonial) {
      return null;
    }

    return {
      testimonial: {
        ...data.testimonial,
        image: data.testimonial.image || "/slider/2.jpg",
      },
    };
  } catch {
    return null;
  }
}

export const defaultHomeProjects = {
  section: {
    eyebrow: "Portfolio Highlights",
    heading: "Latest Projects",
  },
  items: [
    {
      id: 1,
      slug: "iso-branding-excellence",
      title: "ISO Branding Excellence",
      category: "Certification",
      excerpt: "Strategic advisory for visual quality systems",
      image: "/slider/1.jpg",
    },
    {
      id: 2,
      slug: "leadership-workshop",
      title: "Leadership Workshop",
      category: "Training",
      excerpt: "Executive training and cross-team capability uplift",
      image: "/slider/2.jpg",
    },
    {
      id: 3,
      slug: "agricultural-process",
      title: "Agricultural Process",
      category: "Inspection",
      excerpt: "DAE and BARC-focused compliance and process training",
      image: "/slider/3.jpg",
    },
    {
      id: 4,
      slug: "audit-readiness-program",
      title: "Audit Readiness Program",
      category: "Certification",
      excerpt: "On-site preparedness and internal audit acceleration",
      image: "/about.jpg",
    },
    {
      id: 5,
      slug: "certification-accelerator",
      title: "Certification Accelerator",
      category: "Certification",
      excerpt: "Practical roadmap from gap analysis to final approval",
      image: "/slider/2.jpg",
    },
  ],
};

const projectFallbackImages = [
  "/slider/1.jpg",
  "/slider/2.jpg",
  "/slider/3.jpg",
  "/about.jpg",
  "/slider/2.jpg",
];

export function projectImageWithFallback(image, index = 0) {
  if (image) {
    return image;
  }

  return projectFallbackImages[index % projectFallbackImages.length];
}

export async function fetchHomeProjects() {
  try {
    const response = await fetch(`${API_BASE}/api/home-projects`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return defaultHomeProjects;
    }

    const data = await response.json();

    const items = Array.isArray(data?.items) ? data.items : [];

    return {
      section: {
        eyebrow: data?.section?.eyebrow || defaultHomeProjects.section.eyebrow,
        heading: data?.section?.heading || defaultHomeProjects.section.heading,
      },
      items:
        items.length > 0
          ? items.map((item, index) => ({
              ...item,
              image: projectImageWithFallback(item.image, index),
            }))
          : defaultHomeProjects.items,
    };
  } catch {
    return defaultHomeProjects;
  }
}

export async function fetchHomeProject(slug) {
  try {
    const response = await fetch(`${API_BASE}/api/home-projects/${slug}`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    if (!data?.project) {
      return null;
    }

    const project = {
      ...data.project,
      image: data.project.image || "/slider/1.jpg",
    };

    return {
      project,
      all: Array.isArray(data.all) ? data.all : [],
    };
  } catch {
    return null;
  }
}


export {
  formatDisplayDate,
  getIsoCertificate,
  getTrainingCertificate,
  searchIsoCertificates,
  searchTrainingCertificates,
} from "./certificateApi";
