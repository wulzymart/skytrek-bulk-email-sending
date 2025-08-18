
import * as nodemailer from "nodemailer";
import * as SMTPConnection from "nodemailer/lib/smtp-connection";

export async function sendHTMLEmail(options: {
  from: string;
  to: string;
  subject: string;
  html: string;
}) {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    } as SMTPConnection.Options);
    await transporter.sendMail(options);
    return { success: true, message: "Email sent" };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: (error as Error).message || "Failed to send email",
    };
  }
}
export async function sendEmail(options: {
  from: string;
  to: string;
  subject: string;
  message: string;
}) {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    } as SMTPConnection.Options);
    await transporter.sendMail(options);
    return { success: true, message: "Email sent" };
  } catch (error) {
    console.log(error);
    
    return {
      success: false,
      message: (error as Error).message || "Failed to send email",
    };
  }
}
