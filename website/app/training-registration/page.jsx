import TrainingRegistrationForm from "@/components/TrainingRegistrationForm";
import {
  fetchTrainingCourse,
  fetchTrainingCourses,
  fetchTrainingRegistrationContact,
} from "@/lib/api";

export const metadata = {
  title: "Training Registration - Accolade Certifications",
};

export default async function TrainingRegistration({ searchParams }) {
  const params = await searchParams;
  const courseSlug = typeof params?.course === "string" ? params.course : "";

  const [courses, course, contactInfo] = await Promise.all([
    fetchTrainingCourses(),
    courseSlug ? fetchTrainingCourse(courseSlug) : null,
    fetchTrainingRegistrationContact(),
  ]);

  return (
    <TrainingRegistrationForm
      initialCourse={course}
      courses={courses}
      contactInfo={contactInfo}
    />
  );
};
