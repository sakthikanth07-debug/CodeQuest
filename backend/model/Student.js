import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        department: {
            type: String,
            required: true,
            trim: true
        },
        age: {
            type: Number,
            required: true,
            min: 18,
            max: 50
        },
        password: {
            type: String,
            required: true,
            select: false
        },
        imageurl: {
            type: String,
            default: null
        },
        role: {
            type: String,
            enum: ["student","admin"],
            default: "student"
        }
    },
    { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);

export default Student;
