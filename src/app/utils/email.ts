/* eslint-disable @typescript-eslint/no-explicit-any */
import ejs from "ejs";
import status from "http-status";
import nodemailer from "nodemailer";
import path from "path";
import AppError from "../errorHelpers/AppError";
import { envVars } from "../../config/env";

/**
 * Create transporter safely
 */
const transporter = nodemailer.createTransport({
  host: envVars.EMAIL_SENDER.SMTP_HOST,
  port: Number(envVars.EMAIL_SENDER.SMTP_PORT),

  // ✅ Correct secure handling
  secure: Number(envVars.EMAIL_SENDER.SMTP_PORT) === 465,

  auth: {
    user: envVars.EMAIL_SENDER.SMTP_USER,
    pass: envVars.EMAIL_SENDER.SMTP_PASS?.trim(), // ✅ remove accidental spaces
  },

  // ✅ Required for Gmail 587
  tls: {
    rejectUnauthorized: false,
  },
});

/**
 * Email options interface
 */
interface SendEmailOptions {
  to: string;
  subject: string;
  templateName: string;
  templateData: Record<string, any>;
  attachments?: {
    filename: string;
    content: Buffer | string;
    contentType: string;
  }[];
}

/**
 * Send Email Function
 */
export const sendEmail = async ({
  subject,
  templateData,
  templateName,
  to,
  attachments,
}: SendEmailOptions) => {
  try {
    if (!envVars.EMAIL_SENDER.SMTP_FROM) {
      throw new AppError(
        status.INTERNAL_SERVER_ERROR,
        "SMTP_FROM is not configured"
      );
    }

    // Resolve template path
    const templatePath = path.join(
      process.cwd(),
      "src",
      "app",
      "templates",
      `${templateName}.ejs`
    );

    // Render HTML
    const html = await ejs.renderFile(templatePath, templateData);

    // Send email
    const info = await transporter.sendMail({
      from: envVars.EMAIL_SENDER.SMTP_FROM,
      to,
      subject,
      html,
      attachments: attachments?.map((file) => ({
        filename: file.filename,
        content: file.content,
        contentType: file.contentType,
      })),
    });

    console.log(`✅ Email sent to ${to} | MessageId: ${info.messageId}`);

    return info;
  } catch (error: any) {
    console.error("❌ Email Sending Error:", error);

    throw new AppError(
      status.INTERNAL_SERVER_ERROR,
      error?.message || "Failed to send email"
    );
  }
};