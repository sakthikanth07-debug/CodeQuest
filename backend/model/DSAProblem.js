import mongoose from "mongoose";
import { DSA_CATEGORIES } from "../data/dsaProblems.js";

const dsaProblemSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        leetcodeUrl: {
            type: String,
            required: true,
            trim: true
        },
        category: {
            type: String,
            required: true,
            enum: DSA_CATEGORIES,
            index: true
        },
        difficulty: {
            type: String,
            required: true,
            enum: ["Easy", "Medium", "Hard"],
            index: true
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        order: {
            type: Number,
            required: true,
            unique: true,
            min: 1
        }
    },
    {
        timestamps: true
    }
);

dsaProblemSchema.index({ category: 1, order: 1 });

const DSAProblem = mongoose.model("DSAProblem", dsaProblemSchema);

export default DSAProblem;
