import mongoose from "mongoose";

const leetCodeAccountSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student",
            required: true,
            unique: true
        },
        leetcodeUsername: {
            type: String,
            required: true,
            trim: true
        },
        profileUrl: {
            type: String,
            required: true,
            trim: true
        },
        connectedAt: {
            type: Date,
            default: Date.now
        },
        lastSyncedAt: {
            type: Date,
            default: null
        },
        syncStatus: {
            type: String,
            enum: ["idle", "syncing", "success", "error"],
            default: "idle"
        },
        lastSyncError: {
            type: String,
            default: null
        },
        lastSyncNewCount: {
            type: Number,
            default: 0,
            min: 0
        },
        publicStats: {
            totalSolved: { type: Number, default: 0, min: 0 },
            easySolved: { type: Number, default: 0, min: 0 },
            mediumSolved: { type: Number, default: 0, min: 0 },
            hardSolved: { type: Number, default: 0, min: 0 }
        }
    },
    {
        timestamps: true
    }
);

leetCodeAccountSchema.index({ leetcodeUsername: 1 });

const LeetCodeAccount = mongoose.model("LeetCodeAccount", leetCodeAccountSchema);

export default LeetCodeAccount;
