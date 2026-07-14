import { Resend } from "resend";
import { env } from "../config/env.js";
import { escapeHtml } from "../utils/escapeHtml.js";

const resend = new Resend(env.resendApiKey);

const renderContactEmail = ({ name, email, subject, message }) => {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject || "Portfolio Contact Message");
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
      <h2 style="margin-bottom: 16px;">New portfolio contact message</h2>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Subject:</strong> ${safeSubject}</p>
      <div style="margin-top: 18px;">
        <strong>Message:</strong>
        <div style="margin-top: 8px; padding: 12px; border-left: 3px solid #06b6d4; background: #f8fafc;">
          ${safeMessage}
        </div>
      </div>
    </div>
  `;
};

export const sendContactEmail = async (payload) => {
  const subject = payload.subject || "Portfolio Contact Message";

  const { data, error } = await resend.emails.send({
    from: env.resendFromEmail,
    to: [env.contactToEmail],
    reply_to: payload.email,
    subject: `[Portfolio] ${subject}`,
    html: renderContactEmail(payload),
  });

  if (error) {
    const err = new Error("Unable to send email at this time.");
    err.statusCode = 502;
    err.cause = error;
    console.error("Resend error:", error);
    throw err;
  }

  return data;
};
