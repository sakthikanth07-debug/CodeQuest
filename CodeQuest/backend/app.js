
import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import problemRouter from "./route/problemRouter.js";

const app = express();

// Read JSON data from the request body
app.use(express.json());

// Add security headers to the response
app.use(helmet());

// API routes
app.use("/api/problems", problemRouter);

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "CodeQuest Backend is Running!"
  });
});

// Test route for global error handling
app.get("/api/test", (req, res, next) => {
  next(new Error("Demo Error"));
});

// Global error middleware
app.use(errorHandler);

export default app;
