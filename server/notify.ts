import nodemailer from "nodemailer";
import type { Inquiry } from "@shared/schema";

const { SMTP_URL, NOTIFY_EMAIL, NOTIFY_FROM } = process.env;
const transport = SMTP_URL && NOTIFY_EMAIL ? nodemailer.createTransport(SMTP_URL) : null;

if (!transport) {
  console.warn("SMTP_URL or NOTIFY_EMAIL not set: inquiries are stored in the database, but no email is sent.");
}

const SUBJECTS: Record<Inquiry["kind"], string> = {
  owner: "Opening Hours: Gespräch zu einem Lokal",
  seeker: "Opening Hours: Raumanfrage",
  invite: "Opening Hours: Einladung zum Pop-up",
};

/** Emails a new inquiry to NOTIFY_EMAIL. The inquiry is already stored, so a failure here is only logged. */
export async function notifyInquiry(inquiry: Inquiry): Promise<void> {
  if (!transport) return;
  const lines = [
    ["Name", inquiry.name],
    ["E-Mail", inquiry.email],
    ["Telefon", inquiry.phone],
    ["Ort", inquiry.location],
    ["Zeit", inquiry.timing],
    ["Nachricht", inquiry.message],
    ["Sprache", inquiry.language],
  ].filter(([, value]) => value);
  try {
    await transport.sendMail({
      from: NOTIFY_FROM || NOTIFY_EMAIL,
      to: NOTIFY_EMAIL,
      replyTo: { name: inquiry.name, address: inquiry.email },
      subject: SUBJECTS[inquiry.kind],
      text: lines.map(([label, value]) => `${label}: ${value}`).join("\n"),
    });
  } catch (error) {
    console.error(`Could not send email for inquiry ${inquiry.id}:`, error);
  }
}
