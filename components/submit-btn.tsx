import React from "react";
import { FaPaperPlane } from "react-icons/fa";
import { useFormStatus } from "react-dom";

export default function SubmitBtn() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="group flex h-12 min-w-[11rem] items-center justify-center gap-2 rounded-full bg-gray-900 px-6 font-medium text-white transition hover:scale-105 hover:bg-gray-950 active:scale-100 disabled:scale-100 disabled:opacity-70 dark:bg-gray-100 dark:text-gray-950 dark:hover:bg-white"
      disabled={pending}
    >
      {pending ? (
        <>
          <span
            aria-hidden="true"
            className="h-5 w-5 animate-spin rounded-full border-b-2 border-current"
          />
          <span className="sr-only">Sending</span>
        </>
      ) : (
        <>
          Send message
          <FaPaperPlane
            aria-hidden="true"
            className="text-xs opacity-70 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </>
      )}
    </button>
  );
}
