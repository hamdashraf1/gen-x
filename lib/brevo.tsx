/*
import nodemailer from "nodemailer"

const transporter = nodemailer.createTransporter({
  host: process.env.BREVO_SMTP_SERVER,
  port: Number.parseInt(process.env.BREVO_SMTP_PORT!),
  secure: false,
  auth: {
    user: process.env.BREVO_SMTP_USER,
    pass: process.env.BREVO_SMTP_PASS,
  },
})

export async function sendBookingConfirmation(
  to: string,
  bookingDetails: {
    name: string
    serviceType: string
    preferredDate: string
    message?: string
  },
) {
  const mailOptions = {
    from: '"GenX Leadership Academy" <noreply@genxleadershipacademy.com>',
    to,
    subject: "Booking Confirmation - GenX Leadership Academy",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #627F5A;">Booking Confirmation</h2>
        <p>Dear ${bookingDetails.name},</p>
        <p>Thank you for booking with GenX Leadership Academy. Here are your booking details:</p>
        
        <div style="background: #FAF8F4; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Service:</strong> ${bookingDetails.serviceType}</p>
          <p><strong>Preferred Date:</strong> ${bookingDetails.preferredDate}</p>
          ${bookingDetails.message ? `<p><strong>Message:</strong> ${bookingDetails.message}</p>` : ""}
        </div>
        
        <p>We will contact you within 24 hours to confirm your appointment.</p>
        
        <p>Best regards,<br>GenX Leadership Academy Team</p>
      </div>
    `,
  }

  try {
    await transporter.sendMail(mailOptions)
    console.log("Booking confirmation email sent successfully")
  } catch (error) {
    console.error("Error sending email:", error)
    throw error
  }
}
*/

export async function sendBookingConfirmation(
  to: string,
  bookingDetails: {
    name: string
    serviceType: string
    preferredDate: string
    message?: string
  },
) {
  console.log("Email integration disabled. Booking details:", { to, bookingDetails })
  return Promise.resolve()
}
