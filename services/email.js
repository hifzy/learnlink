import { Resend } from "resend";
import dotenv from "dotenv";
dotenv.config();
const resend = new Resend(process.env.RESEND_API_KEY);
export async function sendBookingEmail(toEmail, tutorName, date, time) {
  try {
    await resend.emails.send({
      from: "Learnlink <onboarding@resend.dev",
      to: toEmail,
      subject: "Your LearnlinkBooking is Confirmed!",
      html: `<h2>Booking Confirmed</h2><p>You booked <b>${tutorName}</b> on <b>${date}</b> at <b>${time}</b>.</p>`,
    });
    console.log("Email sent to", toEmail);
  } catch (err) {
    console.log("Email failed:", err.message);
  }
}
