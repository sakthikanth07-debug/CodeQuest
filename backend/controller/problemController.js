
import mongoose from 'mongoose';
import Problem from '../model/Problem.js';
import Student from '../model/Student.js';
import { uploadToCloudinary } from '../utils/uploadToCloudinary.js';
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import emitActivity from "../utils/emitActivity.js";

const getCookieOptions = () => {
    const isProduction =
        process.env.NODE_ENV === "production" || process.env.RENDER === "true";

    return {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        path: "/"
    };
};

// REGISTER STUDENT
export const registerStudent = async (req, res, next) => {
    try {
        const { name, email, department, age, password } = req.body ?? {};

        if (
            typeof name !== "string" ||
            !name.trim() ||
            typeof email !== "string" ||
            typeof department !== "string" ||
            !department.trim() ||
            typeof password !== "string" ||
            !password ||
            age === undefined ||
            age === null ||
            age === ""
        ) {
            return res.status(400).json({
                message: "Name, email, department, age, and password are required."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        if (!normalizedEmail) {
            return res.status(400).json({ message: "A valid email is required." });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name,
            email: normalizedEmail,
            department,
            age,
            password: hashedPassword,
            role: "student"
        });

        res.status(201).json({
            message: "Student registered successfully",
            student: {
                id: student.id,
                name: student.name,
                email: student.email,
                department: student.department,
                age: student.age,
                role: student.role
            }
        });

    } catch (error) {
        next(error);
    }
};

// LOGIN STUDENT
export const loginStudent = async (req, res, next) => {
    try {
        const email = typeof req.body?.email === "string"
            ? req.body.email.trim().toLowerCase()
            : "";
        const password = req.body?.password;

        if (!email || typeof password !== "string" || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        const student = await Student.findOne({
            email
        }).select("+password");

        if (!student || !(await bcrypt.compare(password, student.password))) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        const token = jwt.sign(
    {
        id: student._id,
        name: student.name,
        role: student.role
    },
         process.env.JWT_SECRET,
    {
        expiresIn: "1d"
    }
);

        res.cookie("token", token, {
            ...getCookieOptions(),
            maxAge: 3600000 * 24
        });

        res.status(200).json({
            success: true,
            message: "Login successful",
            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                department: student.department,
                age: student.age,
                role: student.role
            }
        });

    } catch (error) {
        next(error);
    }
};

// LOGOUT STUDENT
export const logoutStudent = (req, res) => {
    res.clearCookie("token", getCookieOptions());

    res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
};

// GET PROFILE
export const getProfile = async (req, res, next) => {
    try {
        const student = await Student.findById(req.user.id)
            .select("name email department age imageurl role");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            student
        });

    } catch (error) {
        next(error);
    }
};

// GET - Fetch all problems
export const getProblem = async (req, res) => {
    try {
        const problems = await Problem.find().sort({ createdAt: -1 });

        res.status(200).json(problems);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// POST - Add a problem
export const addProblem = async (req, res) => {
    try {
        let attachmentUrl = null;
        let attachmentPublicId = null;
        
        // Upload image to Cloudinary if selected
        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            attachmentUrl = typeof result === 'string'
                ? result
                : result.secure_url;

            attachmentPublicId = typeof result === 'string'
                ? null
                : result.public_id;
        }

        const problem = await Problem.create({
            ...req.body,
            attachmentUrl,
            attachmentPublicId
        });

        emitActivity(req, {
             type: "problem_created",
            message: `${req.user.name} added a new problem`
});

        res.status(201).json({
            message: "Problem added successfully",
            problem
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// PUT - Update a problem
export const updateProblem = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid problem ID"
            });
        }

        const updateData = {
            ...req.body
        };

        // Upload new image if selected
        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            updateData.attachmentUrl = typeof result === 'string'
                ? result
                : result.secure_url;

            updateData.attachmentPublicId = typeof result === 'string'
                ? null
                : result.public_id;
        }

        const problem = await Problem.findByIdAndUpdate(
            id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!problem) {
            return res.status(404).json({
                message: "Problem not found"
            });
        }
        emitActivity(req, {
            type: "problem_updated",
            message: `${req.user.name} updated a problem`
});

        res.status(200).json({
            message: "Problem updated successfully",
            problem
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// DELETE - Delete a problem
export const deleteProblem = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid problem ID"
            });
        }

        const problem = await Problem.findByIdAndDelete(id);

        if (!problem) {
            return res.status(404).json({
                message: "Problem not found"
            });
        }
        // Emit live workspace activity
        emitActivity(req, {
             type: "problem_deleted",
             message: `${req.user.name} deleted a problem`
});

        res.status(200).json({
            message: "Problem deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
