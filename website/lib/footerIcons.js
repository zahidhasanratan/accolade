import {
  BriefcaseBusiness,
  FileText,
  Globe,
  Handshake,
  Headset,
  Info,
  Mail,
  MessageCircle,
  ShieldCheck,
  UserRoundPlus,
  Users,
} from "lucide-react";

export function FacebookGlyph({ className = "h-[14px] w-[14px]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073C24 5.446 18.627 0 12 0S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export function LinkedInGlyph({ className = "h-[14px] w-[14px]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.026-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function YouTubeGlyph({ className = "h-[14px] w-[14px]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.7V8.3L16 12l-6.4 3.7z" />
    </svg>
  );
}

const footerLinkIconMap = {
  briefcase: BriefcaseBusiness,
  "user-plus": UserRoundPlus,
  users: Users,
  handshake: Handshake,
  mail: Mail,
  "file-text": FileText,
  globe: Globe,
  info: Info,
  headset: Headset,
  "message-circle": MessageCircle,
  "shield-check": ShieldCheck,
};

const footerSocialIconMap = {
  facebook: FacebookGlyph,
  linkedin: LinkedInGlyph,
  youtube: YouTubeGlyph,
};

export function resolveFooterLinkIcon(iconKey) {
  return footerLinkIconMap[iconKey] || Info;
}

export function resolveFooterSocialIcon(network) {
  return footerSocialIconMap[network] || FacebookGlyph;
}
