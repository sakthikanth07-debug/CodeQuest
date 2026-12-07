
import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";

import errorHandler from "./middleware/errorHandler.js";
import problemRouter from "./route/problemRouter.js";
import aiRouter from "./route/aiRouter.js";

const app = express();

app.use(cors({
    origin: ["http://localhost:5174", "http://localhost:5173"],
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use(helmet());

app.use("/uploads", express.static(path.resolve("uploads")));

// Existing problem routes
app.use("/api/problems", problemRouter);

// New AI chatbot routes
app.use("/api/ai", aiRouter);

app.get("/", (req, res) => {
    res.json({
        message: "CodeQuest Backend is Running!"
    });
});

app.get("/api/test", (req, res, next) => {
    next(new Error("Demo Error"));
});

// Error handler must remain last
app.use(errorHandler);

export default app;
