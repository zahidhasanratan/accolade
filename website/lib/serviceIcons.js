import {
  Award,
  BadgeDollarSign,
  ClipboardCheck,
  FileCheck2,
  FlaskConical,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import { resolveValueIcon } from "@/lib/valueIcons";

export const serviceIconMap = {
  "graduation-cap": GraduationCap,
  "badge-dollar": BadgeDollarSign,
  "file-check": FileCheck2,
  sparkles: Sparkles,
  "clipboard-check": ClipboardCheck,
  wrench: Wrench,
  flask: FlaskConical,
  "shield-check": ShieldCheck,
  award: Award,
  users: Users,
};

export function resolveServiceIcon(iconKey) {
  return serviceIconMap[iconKey] || resolveValueIcon(iconKey);
}
