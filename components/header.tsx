"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { links } from "@/lib/data";
import clsx from "clsx";

type Hash = (typeof links)[number]["hash"] | null;

export default function Header() {
  const [active, setActive] = useState<Hash>(null);
  // after a click, leave the highlight alone while the page scrolls there
  const clickedAt = useRef(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const update = () => {
      if (Date.now() - clickedAt.current < 1000) return;

      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current: Hash = null;

      for (const { hash } of links) {
        const section = document.querySelector(hash);
        if (
          section &&
          section.getBoundingClientRect().top < window.innerHeight * 0.4
        ) {
          current = hash;
        }
      }

      setActive(atEnd ? links[links.length - 1].hash : current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[999] sm:top-6 sm:flex sm:justify-center">
      <nav
        aria-label="Sections"
        className="border-b border-white/40 bg-white/80 px-1 py-1.5 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem] sm:rounded-full sm:border sm:px-2 sm:py-1 dark:border-black/40 dark:bg-gray-950/80"
      >
        <ul className="flex items-center justify-between text-[0.8125rem] font-medium text-gray-600 min-[400px]:justify-center min-[400px]:gap-1 sm:gap-3 sm:text-sm dark:text-gray-400">
          {links.map((link) => (
            <li className="relative" key={link.hash}>
              <a
                className={clsx(
                  "flex min-h-[2.75rem] min-w-[2.75rem] items-center justify-center rounded-full px-2 transition hover:text-gray-950 sm:px-4 dark:hover:text-gray-200",
                  active === link.hash && "text-gray-950 dark:text-gray-100"
                )}
                href={link.hash}
                aria-current={active === link.hash ? "location" : undefined}
                onClick={() => {
                  clickedAt.current = Date.now();
                  setActive(link.hash);
                }}
              >
                {link.name}

                {active === link.hash && (
                  <motion.span
                    className="absolute inset-0 -z-10 rounded-full bg-gray-100 dark:bg-gray-800"
                    layoutId="activeSection"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 30 }
                    }
                  />
                )}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
