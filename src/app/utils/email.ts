import nodemailer from "nodemailer";
import { envVars } from "../config/env";
import AppError from "../errorHelpers/AppError";
import status from "http-status";
import path from "node:path";
import ejs from "ejs";

const transporter = nodemailer.createTransport({
  host: envVars.EMAIL_SENDER_SMTP_HOST,
  secure: true,
  auth: {
    user: envVars.EMAIL_SENDER_SMTP_USER,
    pass: envVars.EMAIL_SENDER_SMTP_PASS,
  },
  port: Number(envVars.EMAIL_SENDER_SMTP_PORT),
});

interface sendEmailOption {
  to: string;
  subject: string;
  templateName: string;
  templateData: Record<string, any>;
  attachments?: {
    filename: string;
    content: Buffer;
    contentType: string;
  }[];
}

export const sendEmail = async (payload: sendEmailOption) => {
  const { subject, templateData, templateName, to, attachments } = payload;

  try {
    const templatePath = path.resolve(
      process.cwd(),
      `src/app/template/${templateName}.ejs`,
    );
    const html = await ejs.renderFile(templatePath, templateData);

    const info = await transporter.sendMail({
      from: envVars.EMAIL_SENDER_SMTP_FROM,
      to,
      subject,
      html,
      attachments : attachments?.map((attachment)=>{
        return {
          filename : attachment.filename,
          content : attachment.content,
          contentType : attachment.contentType
        }
      })
    });

    console.log(`Email send to ${to} : ${info.messageId}`)

  } catch (err) {
    console.log("Failed to send email : ", err);
    throw new AppError(status.INTERNAL_SERVER_ERROR, "Failed to send email");
  }
};
