import DashboardShell from "@/components/dashboard/DashboardShell";
import MyCoursesList from "@/components/dashboard/MyCoursesList";

export const metadata = {
  title: "My Course - Accolade Certifications",
};

export default function DashboardCoursesPage() {
  return (
    <DashboardShell title="My Course">
      <MyCoursesList />
    </DashboardShell>
  );
}
