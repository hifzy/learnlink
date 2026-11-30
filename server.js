import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);
const app = express();
import { isFutureDate } from "./utils/validateDate.js";
mongoose.connect(process.env.MONGO_URI);
const tutorsSchema = new mongoose.Schema({
  name: String,
  subject: String,
  price: Number,
});

const Tutor = mongoose.model("Tutor", tutorsSchema, "tutor");

app.use(express.json());
app.get("/", (req, res) => {
  res.send("Learnlink server is working!");
});

app.get("/api/tutors", async (req, res) => {
  const tutors = await Tutor.find();
  res.json(tutors);
});

app.post("/api/tutors", async (req, res) => {
  const tutor = new Tutor(req.body);
  await tutor.save();
  res.json(tutor);
});

//... User Schema ...
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: { type: String, default: "student" },
});
const User = mongoose.model("user", userSchema);

//... Booking Model
const bookingSchema = new mongoose.Schema({
  tutorId: String,
  studentName: String,
  date: String,
  time: String,
  status: { type: String, default: "booked" },
});
const Booking = mongoose.model("Booking", bookingSchema, "bookings");

//... POST / api/booking--Book a tutor
app.post("/api/bookings", async (req, res) => {
  const { tutorId, studentName, email, subject, date, time } = req.body;
  const tutor = await Tutor.findById(tutorId);
  if (!tutor) {
    return res.status(404).json({ message: "Tutor not found" });
  }

  // No past booking
  if (!isFutureDate(date)) {
    return res.status(400).json({ message: "Please select a future date" });
  }

  //..No double booking
  const alreadyBooked = await Booking.findOne({
    tutorId,
    date,
    time,
    status: "booked",
  });
  if (alreadyBooked) {
    return res
      .status(400)
      .json({ message: "Tutor already booked at this date and time" });
  }

  const newBooking = new Booking({
    tutorId: tutor._id,
    studentName,
    date,
    time,
    status: "booked",
  });

  await newBooking.save();

  //... Send booking confirmation email---
  try {
    const result = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "Your lesson is booked!",
      text: `Hello ${studentName}, your booking is confirmed for ${date} at ${time}`,
    });
    console.log("RESEND RESULT:", result);
    if (result.error) {
      console.log("Email failed - Resend error:", result.error);
    } else {
      console.log("Email sent! ID", result.data?.id);
    }
  } catch (emailError) {
    console.log("Email failed", emailError);
  }
  res.status(201).json(newBooking);
});

//... GET /api/bookings--- see all bookings...
app.get("/api/bookings", async (req, res) => {
  const allBookings = await Booking.find();
  res.json(allBookings);
});

//... GET /api/bookings/:id-- See one booking---
app.get("/api/bookings/:id", async (req, res) => {
  const oneBooking = await Booking.findById(req.params.id);
  if (!oneBooking) {
    return res.status(404).json({ message: "Booking not found" });
  }
  res.json(oneBooking);
});

//... DELETE  /api/bookings/:id--- Delete a booking---
app.delete("/api/bookings/:id", async (req, res) => {
  const deleted = await Booking.findByIdAndDelete(req.params.id);
  if (!deleted) {
    return res.status(404).json({ message: "Booking deleted!" });
  }
  res.json({ message: "Booking deleted!" });
});

//... POST--- Create new user
app.post("/api/users/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    //.. Check if email already exists----
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User already exists with this email" });
    }
    const user = new User({ name, email, password, role: role || "student" });
    await user.save();
    res.status(201).json({ message: "User created", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//... LOGING---
app.post("/api/users/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.status(400).json({ message: "Invalid password" });
    }

    res.json({
      message: "Login successful",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log("Server is running on port 5000");
});
