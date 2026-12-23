import Image from "next/image";
import clsx from "clsx";
import SectionHeading from "./section-heading";
import { experiencesData } from "@/lib/data";

export default function Experience() {
  return (
    <section
      id="experience"
      className="mb-24 w-full max-w-[66rem] scroll-mt-20 sm:mb-36 sm:scroll-mt-28"
    >
      <SectionHeading>My Experience</SectionHeading>

      <div className="relative">
        {/* the line runs beside the cards on small screens, between them on wide ones */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-[1.25rem] top-0 w-1 rounded-full bg-gray-200 lg:left-1/2 lg:-ml-0.5 dark:bg-white/15"
        />
        <ol className="space-y-6 lg:space-y-2">
          {experiencesData.map((job, index) => {
            const left = index % 2 === 0;

            return (
              <li
                key={job.company}
                className={clsx(
                  "reveal relative pl-14 lg:w-1/2",
                  left ? "lg:pl-0 lg:pr-14" : "lg:ml-auto lg:pl-14"
                )}
              >
                <a
                  href={job.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={clsx(
                    "absolute left-0 top-5 h-11 w-11 rounded-full bg-white shadow-lg ring-4 ring-white transition hover:scale-110 lg:h-14 lg:w-14 dark:ring-white/20",
                    left
                      ? "lg:left-auto lg:right-0 lg:translate-x-1/2"
                      : "lg:-translate-x-1/2"
                  )}
                >
                  <Image
                    src={job.logo}
                    alt={`${job.company} logo`}
                    quality={95}
                    sizes="56px"
                    className="h-full w-full rounded-full object-cover"
                  />
                </a>

                <p
                  className={clsx(
                    "absolute top-9 hidden whitespace-nowrap text-sm font-medium text-gray-600 lg:block dark:text-gray-300",
                    left ? "left-full pl-14" : "right-full pr-14"
                  )}
                >
                  {job.date}
                </p>

                <article className="surface p-5 sm:p-6">
                  <h3 className="text-lg font-semibold leading-snug">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium">
                    {job.company}, {job.place}
                  </p>
                  <p className="text-sm text-gray-600 lg:hidden dark:text-gray-300">
                    {job.date}
                  </p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-[0.9375rem] leading-relaxed text-gray-700 marker:text-gray-400 dark:text-gray-300">
                    {job.work.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <ul aria-label="Stack" className="mt-4 flex flex-wrap gap-1.5">
                    {job.stack.map((item) => (
                      <li className="chip" key={item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
