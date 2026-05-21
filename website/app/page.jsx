import {
  fetchHomeAbout,
  fetchHomeProjects,
  fetchHomeTestimonials,
  fetchHomeServices,
  fetchHomeSlider,
  fetchHomeValues,
} from "@/lib/api";
import HomePage from "@/components/HomePage";

export default async function Home() {
  const [slides, homeValues, homeAbout, homeServices, homeProjects, homeTestimonials] =
    await Promise.all([
      fetchHomeSlider(),
      fetchHomeValues(),
      fetchHomeAbout(),
      fetchHomeServices(),
      fetchHomeProjects(),
      fetchHomeTestimonials(),
    ]);

  return (
    <HomePage
      slides={slides}
      homeValues={homeValues}
      homeAbout={homeAbout}
      homeServices={homeServices}
      homeProjects={homeProjects}
      homeTestimonials={homeTestimonials}
    />
  );
}
