import express from "express";
import mongoose from "mongoose";
import tutorRoutes from "./routes/tutors.js";
import bookingRoutes from "./routes/bookings.js";

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/learnlink")
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log(err));

//Use Routes
app.use("/api/tutors", tutorRoutes);
app.use("/api/bookings", bookingRoutes);
app.get("/", (req, res) => {
    res.send("Learnlink API is running");
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`)); 
