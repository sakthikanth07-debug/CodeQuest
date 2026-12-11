import dotenv from "dotenv";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";

import errorHandler from "./middleware/errorHandler.js";
import problemRouter from "./route/problemRouter.js";
import aiRouter from "./route/aiRouter.js";
import dsaRouter from "./route/dsaRouter.js";

if (process.env.NODE_ENV !== "test") {
    dotenv.config({ quiet: true });
}

const normalizeOrigin = (url) =>
    typeof url === "string" ? url.trim().replace(/\/+$/, "") : "";

export const getAllowedOrigins = () => {
    const envOrigins = (process.env.CLIENT_URL || "")
        .split(",")
        .map(normalizeOrigin)
        .filter(Boolean);

    return [
        ...new Set([
            ...envOrigins,
            "http://localhost:5173",
            "http://localhost:5174"
        ])
    ];
};

export const corsOriginCheck = (origin, callback) => {
    if (!origin || getAllowedOrigins().includes(normalizeOrigin(origin))) {
        return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS"));
};

const app = express();

// Required behind Render's reverse proxy for secure cookies and rate limiting
app.set("trust proxy", 1);

app.use(cors({
    origin: corsOriginCheck,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use(helmet());

app.use("/uploads", express.static(path.resolve("uploads")));

// Existing problem routes
app.use("/api/problems", problemRouter);

// AI chatbot routes
app.use("/api/ai", aiRouter);

// LeetCode DSA tracker routes
app.use("/api/dsa", dsaRouter);

app.get("/", (req, res) => {
    res.json({
        message: "CodeQuest Backend is Running!"
    });
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        message: "CodeQuest Backend is Healthy"
    });
});

app.get("/api/test", (req, res, next) => {
    next(new Error("Demo Error"));
});

// Error handler must remain last
app.use(errorHandler);

export default app;
