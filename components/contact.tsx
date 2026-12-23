import SectionHeading from "./section-heading";
import ContactForm from "./contact-form";
import { contact } from "@/lib/data";

export default function Contact() {
  return (
    <section
      id="contact"
      className="mb-20 w-[min(100%,38rem)] scroll-mt-20 text-center sm:mb-28 sm:scroll-mt-28"
    >
      <SectionHeading>Contact Me</SectionHeading>

      <p className="-mt-4 text-gray-700 sm:-mt-6 dark:text-gray-300">
        Please contact me directly at{" "}
        <a
          className="block break-all font-medium underline underline-offset-4 sm:inline"
          href={`mailto:${contact.email}`}
        >
          {contact.email}
        </a>{" "}
        or through this form.
      </p>

      <ContactForm />
    </section>
  );
}
