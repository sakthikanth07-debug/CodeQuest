import mongoose from "mongoose";

const dsaProgressSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student",
            required: true,
            index: true
        },
        problemId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "DSAProblem",
            required: true,
            index: true
        },
        status: {
            type: String,
            enum: ["solved"],
            default: "solved",
            required: true
        },
        solvedAt: {
            type: Date,
            default: Date.now
        },
        verificationSource: {
            type: String,
            enum: ["leetcode_recent_ac", "historical_import", "manual_verified"],
            required: true
        },
        lastVerifiedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

dsaProgressSchema.index({ userId: 1, problemId: 1 }, { unique: true });
dsaProgressSchema.index({ userId: 1, solvedAt: -1 });

const DSAProgress = mongoose.model("DSAProgress", dsaProgressSchema);

export default DSAProgress;
