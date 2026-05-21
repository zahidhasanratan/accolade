import DashboardShell from "@/components/dashboard/DashboardShell";
import ProfileForm from "@/components/dashboard/ProfileForm";

export const metadata = {
  title: "My Profile - Accolade Certifications",
};

export default function DashboardProfilePage() {
  return (
    <DashboardShell title="My Profile">
      <ProfileForm />
    </DashboardShell>
  );
}
