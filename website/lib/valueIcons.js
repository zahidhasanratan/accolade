import {
  Award,
  BadgeCheck,
  Banknote,
  CheckCircle,
  FileCheck2,
  GraduationCap,
  HandHeart,
  Heart,
  Lock,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";

export const valueIconMap = {
  "shield-check": ShieldCheck,
  "hand-heart": HandHeart,
  lock: Lock,
  banknote: Banknote,
  "badge-check": BadgeCheck,
  award: Award,
  users: Users,
  star: Star,
  heart: Heart,
  "check-circle": CheckCircle,
  "graduation-cap": GraduationCap,
  "file-check": FileCheck2,
};

export function resolveValueIcon(iconKey) {
  return valueIconMap[iconKey] || ShieldCheck;
}
