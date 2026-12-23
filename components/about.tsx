import { LuGraduationCap } from "react-icons/lu";
import SectionHeading from "./section-heading";
import { education } from "@/lib/data";

export default function About() {
  return (
    <section
      id="about"
      className="mb-24 w-full max-w-[42rem] scroll-mt-20 text-center leading-8 sm:mb-36 sm:scroll-mt-28"
    >
      <SectionHeading>About Me</SectionHeading>
      <p className="mb-4 text-[1.0625rem] sm:text-lg sm:leading-8">
        I'm a computer engineer from Tanta University who has worked on both
        frontend and backend, so I know what the people using my APIs need. For
        the last two years I've worked on accounting and e-invoicing. I'm
        available for full-time backend roles, remote or with a team in the
        region.
      </p>
      <p>
        <span className="italic">When I'm not coding</span>, I enjoy playing
        video games and doing exercises. I also enjoy{" "}
        <span className="font-medium">learning new things</span>.
      </p>

      <div className="reveal surface mt-10 flex flex-col items-center gap-4 p-5 text-center sm:flex-row sm:items-start sm:p-6 sm:text-left">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ecebfd] text-2xl text-indigo-900 dark:bg-white/10 dark:text-indigo-200"
        >
          <LuGraduationCap />
        </span>
        <div className="leading-relaxed">
          <h3 className="font-semibold">{education.degree}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {education.school}, {education.date}
          </p>
          <p className="mt-2 text-sm">{education.project}</p>
        </div>
      </div>
    </section>
  );
}
