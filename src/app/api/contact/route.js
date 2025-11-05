import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { z } from 'zod'

const ContactSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(7).optional(),
  message: z.string().max(500).optional(),
  company: z.string().optional(),
})

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT, // or 587
  secure: true, // true for 465, false for 587
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
})

export async function POST(req) {
  const body = await req.json()

  const result = ContactSchema.safeParse(body)
  if (!result.success) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
  }
  if (body['hiddenField']) {
    return NextResponse.json({ error: 'Spam detected' }, { status: 400 })
  }
  const { firstName, lastName, email, phone, message, company } = body

  await transporter.sendMail({
    from: `"${firstName} ${lastName}" <${process.env.EMAIL_USER}>`,
    to: 'alexmar19190@gmail.com',
    subject: 'New Contact Form Submission',
    html: `
          <p><strong>Name:</strong> ${firstName} ${lastName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Company:</strong> ${company}</p>
          <p><strong>Message:</strong><br>${message}</p>
        `,
  })

  return NextResponse.json({ success: true })
}

;('SheetsFlow')
