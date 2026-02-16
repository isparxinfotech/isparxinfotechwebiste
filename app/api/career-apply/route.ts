import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: Request) {
  try {
    const formData = await req.formData()

    const company = String(formData.get('company') || 'iSparx')
    const role = String(formData.get('role') || 'General Application')
    const fullName = String(formData.get('fullName') || '')
    const email = String(formData.get('email') || '')
    const phone = String(formData.get('phone') || '')
    const experience = String(formData.get('experience') || '')
    const location = String(formData.get('location') || '')
    const portfolio = String(formData.get('portfolio') || '')
    const message = String(formData.get('message') || '')
    const resume = formData.get('resume') as File | null

    if (!fullName || !email || !phone || !experience || !location) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
    }

    if (!resume) {
      return NextResponse.json({ error: 'Resume is required.' }, { status: 400 })
    }

    // Convert File -> Buffer (for nodemailer attachment)
    const bytes = await resume.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Gmail SMTP (uses App Password) - same env vars as contact page
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    const subject = `New Job Application - ${role} (${fullName})`

    const text = `
New Job Application (iSparx Website)

Company: ${company}
Role: ${role}

Full Name: ${fullName}
Email: ${email}
Phone: ${phone}
Experience: ${experience}
Location: ${location}
Portfolio/LinkedIn: ${portfolio || '-'}

Message:
${message || '-'}
`

    await transporter.sendMail({
      from: `"iSparx Careers" <${process.env.GMAIL_USER}>`,
      to: 'isparxinfotech@gmail.com', // ✅ change to your HR email if needed
      replyTo: email,
      subject,
      text,
      attachments: [
        {
          filename: resume.name,
          content: buffer,
          contentType: resume.type || 'application/octet-stream',
        },
      ],
    })

    return NextResponse.json({ ok: true }, { status: 200 })
  } catch (err) {
    return NextResponse.json({ error: 'Email sending failed.' }, { status: 500 })
  }
}
