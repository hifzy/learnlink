import mongoose from "mongoose";

const tutorSchema = new mongoose.Schema({
    name: {type: string, require: true},
    subject: {type: string, require: true},
    price: {type: Number, require: true},
    email: string
});

const Tutor = mongoose.model("Tutor", tutorSchema, "tutor");
export default Tutor;