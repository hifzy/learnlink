import { isFutureDate } from '../utils/validateDate.js';
import express from "express";
import Booking from "../models/Booking";
import { sendBookingEmail } from "../services/email.js";

const router = express.Router();

router.post("/", async (req, res) => { 
  try {
    const { tutorId, studentName, studentEmail, subject, date, time } =
      req.body;
      if (!isFutureDate(date)) {
        return res.status(400).json({ message:"Please select a future date"});
      }
    const booking = new Booking({
      tutorId,
      studentName,
      studentEmail,
      subject,
      date,
      time,
    });
    await booking.save();
    await sendBookingEmail(studentEmail, tutorId, date, time);
    res.status(201).json(booking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings);
});

export default router;
