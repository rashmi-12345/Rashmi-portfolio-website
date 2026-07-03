import nodemailer from "nodemailer";
import { ContactPayload } from "@/lib/validation";
import { site } from "@/lib/site";

export async function sendContactEmail(payload: ContactPayload) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.info("Email credentials missing. Contact payload:", payload);
    return { skipped: true };
  }

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: { user, pass }
  });

  const lines = Object.entries(payload)
    .filter(([key, value]) => key !== "website" && value)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");

  await transporter.sendMail({
    from: process.env.SMTP_FROM ?? user,
    to: process.env.CONTACT_TO_EMAIL ?? site.email,
    replyTo: payload.email,
    subject: `New consultation request from ${payload.name}`,
    text: lines
  });

  return { skipped: false };
}
