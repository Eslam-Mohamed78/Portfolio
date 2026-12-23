import Image from "next/image";
import clsx from "clsx";
import { FaGithub } from "react-icons/fa";
import { LuExternalLink, LuPlay } from "react-icons/lu";
import type { ProjectData } from "@/lib/data";
import ProjectDiagram from "./project-diagram";

const linkIcons = {
  code: FaGithub,
  demo: LuExternalLink,
  video: LuPlay,
  site: LuExternalLink,
  doc: LuExternalLink,
};

export default function Project({
  title,
  context,
  description,
  stack,
  links,
  diagram,
  image,
  alt,
  flipped,
}: ProjectData & { flipped: boolean }) {
  return (
    <article className="reveal group surface relative overflow-hidden sm:flex sm:min-h-[22rem]">
      <div
        className={clsx(
          "flex flex-col p-5 sm:w-1/2 sm:p-8",
          flipped && "sm:order-2"
        )}
      >
        <h3 className="text-2xl font-semibold leading-tight tracking-tight">
          {title}
        </h3>
        <p className="mt-1 text-sm font-medium text-gray-600 dark:text-gray-400">
          {context}
        </p>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-gray-700 dark:text-gray-300">
          {description}
        </p>
        <ul aria-label="Stack" className="mt-4 flex flex-wrap gap-1.5">
          {stack.map((item) => (
            <li className="chip" key={item}>
              {item}
            </li>
          ))}
        </ul>

        {links.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-2 pt-5">
            {links.map(({ kind, label, url }) => {
              const Icon = linkIcons[kind];

              return (
                <li key={url}>
                  <a
                    className="pill"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon aria-hidden="true" />
                    {label}
                    <span className="sr-only">, {title}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {diagram ? (
        <div
          className={clsx(
            "flex items-end justify-center bg-gradient-to-br from-[#fbe2e3]/60 to-[#dbd7fb]/70 px-3 pt-5 sm:w-1/2 sm:px-5 sm:pt-8 dark:from-[#946263]/25 dark:to-[#676394]/30",
            flipped && "sm:order-1"
          )}
        >
          <div className="w-full max-w-[20rem] rounded-t-xl bg-white p-3 shadow-2xl transition duration-300 sm:flex sm:h-full sm:items-center motion-safe:group-hover:-translate-y-1.5 dark:bg-gray-900">
            <ProjectDiagram kind={diagram} />
          </div>
        </div>
      ) : (
        <div
          className={clsx(
            "relative px-4 sm:w-1/2 sm:px-0",
            flipped && "sm:order-1"
          )}
        >
          <Image
            src={image}
            alt={alt}
            quality={95}
            sizes="(min-width: 640px) 452px, 100vw"
            className={clsx(
              "w-full rounded-t-lg shadow-2xl transition duration-300 max-sm:max-h-56 max-sm:object-cover max-sm:object-top sm:absolute sm:top-8 sm:w-[28.25rem] sm:max-w-none motion-safe:group-hover:translate-y-3 motion-safe:group-hover:scale-[1.04]",
              flipped
                ? "sm:right-0 motion-safe:group-hover:translate-x-3 motion-safe:group-hover:rotate-2"
                : "sm:left-0 motion-safe:group-hover:-translate-x-3 motion-safe:group-hover:-rotate-2"
            )}
          />
        </div>
      )}
    </article>
  );
}
