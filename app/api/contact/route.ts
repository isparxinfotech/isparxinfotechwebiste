import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, company, phone, service, message } = body || {}

    if (!name || !email || !service || !message) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
    }

    // Gmail SMTP (uses App Password)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    const subject = `New Contact Message - ${service}`

    const text = `
New Contact Message (iSparx Website)

Name: ${name}
Email: ${email}
Company: ${company || '-'}
Phone: ${phone || '-'}

Service: ${service}

Message:
${message}
`

    await transporter.sendMail({
      from: `"iSparx Website" <${process.env.GMAIL_USER}>`,
      to: 'isparxinfotech@gmail.com',
      replyTo: email,
      subject,
      text,
    })

    return NextResponse.json({ ok: true }, { status: 200 })
  } catch (err) {
    return NextResponse.json({ error: 'Email sending failed.' }, { status: 500 })
  }
}
