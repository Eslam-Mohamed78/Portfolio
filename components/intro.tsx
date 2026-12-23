import Image from "next/image";
import { HiDownload } from "react-icons/hi";
import { FaGithubSquare } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { BsArrowRight, BsLinkedin } from "react-icons/bs";
import { LuMail } from "react-icons/lu";
import { contact } from "@/lib/data";
import eslamMohamedImg from "@/public/eslam-mohamed.jpg";

const profiles = [
  { label: "Email Eslam", url: `mailto:${contact.email}`, Icon: LuMail },
  { label: "LinkedIn profile", url: contact.linkedin, Icon: BsLinkedin },
  { label: "GitHub profile", url: contact.github, Icon: FaGithubSquare },
  { label: "LeetCode profile", url: contact.leetcode, Icon: SiLeetcode },
];

export default function Intro() {
  return (
    <section id="home" className="mb-20 max-w-[46rem] text-center sm:mb-0">
      <div className="enter flex items-center justify-center">
        <div className="relative">
          <Image
            src={eslamMohamedImg}
            alt="Eslam Mohamed portrait"
            quality={95}
            priority
            sizes="168px"
            className="h-36 w-36 sm:h-[168px] sm:w-[168px] rounded-full object-cover border-[0.35rem] border-white shadow-xl"
          />
          <span aria-hidden="true" className="absolute bottom-0 right-0 text-4xl">
            👋
          </span>
        </div>
      </div>

      <h1 className="enter mb-7 mt-5 sm:mb-8 sm:mt-6">
        <span className="block text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
          Hello, I'm Eslam Mohamed.
        </span>{" "}
        <span className="mx-auto mt-4 block max-w-[40rem] text-lg leading-relaxed text-gray-800 sm:text-[1.375rem] dark:text-gray-100">
          I'm a backend engineer working in{" "}
          <span className="whitespace-nowrap font-semibold underline decoration-2 underline-offset-4">
            Node.js and NestJS
          </span>
          , building accounting, e&#8209;invoicing and real&#8209;time systems.
        </span>
      </h1>

      <div className="enter flex flex-col items-center justify-center gap-3 font-medium [animation-delay:60ms] sm:flex-row sm:gap-2">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <a
            href="#contact"
            className="group flex min-h-[3rem] items-center gap-2 rounded-full bg-gray-900 px-4 text-[0.9375rem] text-white transition hover:scale-105 hover:bg-gray-950 active:scale-100 sm:px-7 sm:text-base dark:bg-gray-100 dark:text-gray-950 dark:hover:bg-white"
          >
            Contact me here
            <BsArrowRight
              aria-hidden="true"
              className="opacity-70 transition group-hover:translate-x-1"
            />
          </a>
          <a
            className="group flex min-h-[3rem] items-center gap-2 rounded-full bg-white px-4 text-[0.9375rem] transition hover:scale-105 active:scale-100 sm:px-7 sm:text-base borderBlack dark:bg-white/10"
            href={contact.cv}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download CV
            <HiDownload
              aria-hidden="true"
              className="opacity-60 transition group-hover:translate-y-0.5"
            />
          </a>
        </div>

        <ul className="flex gap-2">
          {profiles.map(({ label, url, Icon }) => (
            <li key={label}>
              <a
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl text-gray-700 transition hover:scale-110 hover:text-gray-950 active:scale-100 borderBlack dark:bg-white/10 dark:text-gray-200 dark:hover:text-white"
                href={url}
                aria-label={label}
                {...(url.startsWith("mailto:")
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
              >
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
