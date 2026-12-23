"use server";

import React from "react";
import { Resend } from "resend";
import { validateString } from "@/lib/utils";
import ContactFormEmail from "@/email/contact-form-email";

type SendEmailResult =
  | { data: { id: string }; error?: never; field?: never }
  | { data?: never; error: string; field?: "senderEmail" | "message" };

// deliberately strict: no spaces, lists or display names, and a dot in the domain
const EMAIL_PATTERN = /^[^\s@<>,;:"()[\]\\]+@[^\s@<>,;:"()[\]\\.]+(\.[^\s@<>,;:"()[\]\\.]+)+$/;

const SEND_FAILED =
  "Your message could not be sent. Please try again later or email me directly.";

const readField = (formData: FormData, name: string) => {
  const value = formData.get(name);
  // browsers submit line breaks as CRLF, which would count twice against maxLength
  return typeof value === "string" ? value.replace(/\r\n/g, "\n").trim() : "";
};

export const sendEmail = async (
  formData: FormData
): Promise<SendEmailResult> => {
  // honeypot: people never see this field, so only bots fill it in
  if (formData.get("referralCode")) {
    return { data: { id: crypto.randomUUID() } };
  }

  const senderEmail = readField(formData, "senderEmail");
  const message = readField(formData, "message");

  if (!validateString(senderEmail, 254) || !EMAIL_PATTERN.test(senderEmail)) {
    return {
      error: "Enter a valid email address, like name@example.com.",
      field: "senderEmail",
    };
  }
  if (!validateString(message, 5000)) {
    return {
      error: "Write a message of up to 5,000 characters.",
      field: "message",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error("sendEmail: RESEND_API_KEY is not set");
    return { error: SEND_FAILED };
  }

  try {
    const { data, error } = await new Resend(apiKey).emails.send({
      from: "Contact Form <onboarding@resend.dev>",
      to: "eslam.mohamed.swe@gmail.com",
      subject: "Message from portfolio contact form",
      replyTo: senderEmail,
      react: React.createElement(ContactFormEmail, { message, senderEmail }),
    });

    // Resend reports API failures in the return value instead of throwing
    if (error) {
      console.error(
        `sendEmail: provider error ${error.name} (${error.statusCode}): ${error.message}`
      );
      return { error: SEND_FAILED };
    }

    return { data: { id: data.id } };
  } catch (error: unknown) {
    console.error(
      `sendEmail: ${error instanceof Error ? error.message : "unknown error"}`
    );
    return { error: SEND_FAILED };
  }
};
