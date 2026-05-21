import ContactAddress from "@/components/ContactAddress";
import ContactForm from "@/components/ContactForm";
import InnerBanner from "@/components/InnerBanner";
import { fetchContactOffices } from "@/lib/api";

export const metadata = {
  title: "Contact - Accolade Certifications",
};

export default async function Contact() {
  const contactOffices = await fetchContactOffices();

  return (
    <>
      <InnerBanner title="Contact Us" current="Contact Us" />

      <section className="bg-white px-4 py-16">
        <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(320px,0.9fr)]">
          <div>
            <h2 className="mb-8 text-3xl font-extrabold text-slate-800">Send Us Message</h2>
            <ContactForm />
          </div>

          <ContactAddress
            sectionTitle={contactOffices.sectionTitle}
            offices={contactOffices.offices}
          />
        </div>
      </section>
    </>
  );
}
