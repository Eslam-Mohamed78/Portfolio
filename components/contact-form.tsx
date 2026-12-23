"use client";

import { useRef, useState } from "react";
import { LuCircleAlert, LuCircleCheck } from "react-icons/lu";
import { sendEmail } from "@/actions/sendEmail";
import SubmitBtn from "./submit-btn";

type Field = "senderEmail" | "message";

type Status =
  | { kind: "idle" }
  | { kind: "success" }
  | { kind: "error"; text: string; field?: Field };

const FIELD =
  "mt-1.5 block w-full rounded-xl border border-gray-500 bg-white px-4 text-base text-gray-950 aria-[invalid]:border-2 aria-[invalid]:border-red-700 dark:border-gray-400 dark:bg-gray-800 dark:text-gray-50 dark:aria-[invalid]:border-red-300";

export default function ContactForm() {
  // controlled, so React's post-action form reset keeps the text after a failure
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const form = useRef<HTMLFormElement>(null);

  const fail = (text: string, field?: Field) => {
    setStatus({ kind: "error", text, field });
    if (field) form.current?.querySelector<HTMLElement>(`#${field}`)?.focus();
  };

  const invalid = (field: Field) =>
    status.kind === "error" && status.field === field
      ? { "aria-invalid": true, "aria-describedby": "contact-status" }
      : {};

  return (
    <form
      ref={form}
      noValidate
      aria-label="Send me a message"
      className="mt-8 text-left"
      action={async (formData) => {
        setStatus({ kind: "idle" });
        try {
          const result = await sendEmail(formData);

          if (result.error !== undefined) {
            fail(result.error, result.field);
            return;
          }
        } catch {
          fail("Your message could not be sent. Please try again.");
          return;
        }

        setSenderEmail("");
        setMessage("");
        setStatus({ kind: "success" });
      }}
    >
      <div className="sr-only" aria-hidden="true">
        <input type="text" name="referralCode" tabIndex={-1} autoComplete="off" />
      </div>
      <label htmlFor="senderEmail" className="text-sm font-semibold">
        Your email
      </label>
      <input
        id="senderEmail"
        name="senderEmail"
        type="email"
        autoComplete="email"
        required
        maxLength={254}
        value={senderEmail}
        onChange={(e) => setSenderEmail(e.target.value)}
        className={`${FIELD} h-14`}
        {...invalid("senderEmail")}
      />
      <label htmlFor="message" className="mt-4 block text-sm font-semibold">
        Your message
      </label>
      <textarea
        id="message"
        name="message"
        required
        maxLength={5000}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className={`${FIELD} h-48 py-3`}
        {...invalid("message")}
      />
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <span className="needs-js">
          <SubmitBtn />
        </span>
        <p id="contact-status" role="status" className="flex-1 basis-56 text-sm">
          {status.kind === "error" && (
            <span className="flex items-start gap-2 font-semibold text-red-700 dark:text-red-300">
              <LuCircleAlert aria-hidden="true" className="mt-0.5 shrink-0" />
              {status.text}
            </span>
          )}
          {status.kind === "success" && (
            <span className="flex items-center gap-2 font-semibold text-green-800 dark:text-green-300">
              <LuCircleCheck aria-hidden="true" className="shrink-0" />
              Message sent. Thank you.
            </span>
          )}
        </p>
      </div>
      <noscript>
        <p className="mt-3">
          This form needs JavaScript. Email me at the address above instead.
        </p>
      </noscript>
    </form>
  );
}
