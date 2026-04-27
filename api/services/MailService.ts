import { Resend } from 'resend'

export class MailService {
  static async sendMail(input: { to: string; subject: string; html: string; text?: string }) {
    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      throw new Error('RESEND_API_KEY is not configured')
    }

    const from = process.env.MAIL_FROM || 'CIV VII Intel <onboarding@resend.dev>'
    const resend = new Resend(apiKey)

    return resend.emails.send({
      from,
      to: input.to,
      subject: input.subject,
      html: input.html,
      text: input.text,
    })
  }
}

