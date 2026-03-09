import ContactEmail from "@/email";
import { render } from "@react-email/render";
import { NextRequest } from "next/server";
import nodemailer from "nodemailer";
import Mail from "nodemailer/lib/mailer";
import { ReactElement } from "react";

/**
 * API route untuk kontak
 * Menangani permintaan POST untuk mengirim email kontak dari formulir kontak menggunakan nodemailer.
 */
export async function POST(req: NextRequest) {
  const body = await req.json()

  const { name, email, message, subject } = body

  // Konfigurasi transporter nodemailer menggunakan layanan Gmail
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.NEXT_PUBLIC_EMAIL as string, // Email pengirim (dari .env)
      pass: process.env.NEXT_PUBLIC_EMAIL_PASSWORD as string, // Password email pengirim (dari .env)
    },
  })

  const emailHtml = await render(
    ContactEmail({ email, name, subject, message }) as ReactElement
  )

  const mailOptions: Mail.Options = {
    from: email,
    to: process.env.NEXT_PUBLIC_EMAIL as string, // Email penerima (dari .env)
    subject: subject,
    replyTo: email,
    html: emailHtml,
  }

  const sendMailPromise = () =>
    new Promise<string>((resolve, reject) => {
      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          reject(error)
        } else {
          resolve(info.response)
        }
      })
    })

  try {
    await sendMailPromise()
    return new Response("Email sent", { status: 200 })
  } catch (error) {
    console.error(error)
    return new Response("Error sending email", { status: 500 })
  }
}