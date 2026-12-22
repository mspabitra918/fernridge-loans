// Shared by the contact form and POST /api/contact.
import { contactTopics } from "@/data/content";

export type ContactInput = {
  name: string;
  email: string;
  /** Digits only, or empty. */
  phone: string;
  topic: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MESSAGE_MAX = 2000;

export function validateContact(input: Partial<ContactInput>): ContactErrors {
  const e: ContactErrors = {};
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  if (str(input.name).length < 2) e.name = "Enter your full name.";
  else if (str(input.name).length > 100) e.name = "Name is too long.";
  if (!EMAIL.test(str(input.email))) e.email = "Enter a valid email address.";
  const phone = str(input.phone);
  if (phone && !/^\d{10}$/.test(phone)) e.phone = "Enter a 10-digit phone number, or leave it blank.";
  if (!contactTopics.includes(str(input.topic) as (typeof contactTopics)[number])) e.topic = "Choose a topic.";
  const msg = str(input.message);
  if (msg.length < 10) e.message = "Tell us a bit more (at least 10 characters).";
  else if (msg.length > MESSAGE_MAX) e.message = `Keep it under ${MESSAGE_MAX} characters.`;
  // Guard against SSNs and long account numbers being pasted into a plain-text message.
  else if (/\b\d{3}-\d{2}-\d{4}\b|\b\d{9}\b|\b\d{12,17}\b/.test(msg))
    e.message = "Please remove numbers that look like an SSN or account number.";

  return e;
}
