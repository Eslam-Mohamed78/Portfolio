import React from "react";

export default function Footer() {
  return (
    <footer className="mb-10 px-4 pb-8 text-center text-gray-600 sm:pb-0 dark:text-gray-400">
      <small className="mb-2 block text-xs">
        &copy; {new Date().getFullYear()} Eslam Mohamed. All rights reserved.
      </small>
      <p className="mx-auto max-w-[45rem] text-xs leading-relaxed">
        <span className="font-semibold">About this website:</span> built with
        React & Next.js (App Router & Server Actions), TypeScript, Tailwind CSS,
        Framer Motion, React Email & Resend, Vercel hosting.
      </p>
    </footer>
  );
}
