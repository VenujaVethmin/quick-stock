'use server'

import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false, // 587
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendEmail({ to , subject , text}: { to: string, subject: string , text: string }) {
  const info = await transporter.sendMail({
    from: `"Quick Stock" <${process.env.SMTP_USER}>`,
    to,
    subject : subject,
    text: text,
   
  });

  console.log("Message sent:", info.messageId);
}