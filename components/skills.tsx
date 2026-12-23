import SectionHeading from "./section-heading";
import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section
      id="skills"
      className="mb-24 w-full max-w-[53rem] scroll-mt-20 text-center sm:mb-36 sm:scroll-mt-28"
    >
      <SectionHeading>Skills & Tools</SectionHeading>
      <div className="space-y-7">
        {skillGroups.map((group) => (
          <div key={group.name} className="reveal">
            <h3 className="mb-3 text-base font-semibold">{group.name}</h3>
            <ul className="flex flex-wrap justify-center gap-2 text-base text-gray-800 sm:text-lg">
              {group.skills.map((skill) => (
                <li
                  className="rounded-xl bg-white px-4 py-2.5 borderBlack sm:px-5 sm:py-3 dark:bg-white/10 dark:text-gray-200"
                  key={skill}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
