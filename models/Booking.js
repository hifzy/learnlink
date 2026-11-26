import mongoose from "mongoose";
const bookingSchema = new mongoose.Schema({
    tutorId: {type: String, required: true},
    studentName: {type: String, required; true},
    subject: String,
    date: String,
    time: String,
    createdAt: { type: Date, default: Date.now}
})

const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;