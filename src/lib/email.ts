import { Resend } from 'resend'

export const resend = new Resend(process.env.RESEND_API_KEY)

export const sendBookingConfirmation = async (data: {
  guestEmail: string
  guestName: string
  bookingId: string
  roomName: string
  checkIn: Date
  checkOut: Date
  totalPrice: number
}) => {
  try {
    await resend.emails.send({
      from: 'Grand Horizon Hotel <bookings@grandhorizon.com>',
      to: data.guestEmail,
      subject: `Booking Confirmed - ${data.roomName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <h1 style="color: #8c6b60; text-align: center;">Booking Confirmed</h1>
          <p>Dear ${data.guestName},</p>
          <p>Thank you for your booking at Grand Horizon Hotel. Your reservation has been confirmed.</p>
          
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0;">Booking Details</h3>
            <p><strong>Booking Reference:</strong> #${data.bookingId.slice(-8).toUpperCase()}</p>
            <p><strong>Room:</strong> ${data.roomName}</p>
            <p><strong>Check-in:</strong> ${data.checkIn.toLocaleDateString()}</p>
            <p><strong>Check-out:</strong> ${data.checkOut.toLocaleDateString()}</p>
            <p><strong>Total:</strong> $${data.totalPrice.toFixed(2)}</p>
          </div>
          
          <p>If you have any questions, please don't hesitate to contact us.</p>
          <p style="color: #8c6b60;">Best regards,<br>Grand Horizon Hotel Team</p>
        </div>
      `,
    })
  } catch (error) {
    console.error('Failed to send confirmation email:', error)
  }
}

export const sendAdminAlert = async (data: {
  bookingId: string
  guestName: string
  roomName: string
  totalPrice: number
}) => {
  try {
    await resend.emails.send({
      from: 'Grand Horizon Hotel <bookings@grandhorizon.com>',
       to: process.env.ADMIN_EMAIL || 'hnradepoju@gmail.com',
      subject: 'New Booking Received',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <h1 style="color: #8c6b60; text-align: center;">New Booking Alert</h1>
          <p>A new booking has been made on your website.</p>
          
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0;">Booking Details</h3>
            <p><strong>Booking ID:</strong> ${data.bookingId}</p>
            <p><strong>Guest:</strong> ${data.guestName}</p>
            <p><strong>Room:</strong> ${data.roomName}</p>
            <p><strong>Amount:</strong> $${data.totalPrice.toFixed(2)}</p>
          </div>
          
          <p>Log in to your admin dashboard to view more details.</p>
        </div>
      `,
    })
  } catch (error) {
    console.error('Failed to send admin alert email:', error)
  }
}
