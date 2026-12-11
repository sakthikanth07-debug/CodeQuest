import rateLimit from "express-rate-limit";

const dsaRateLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 15,
    message: {
        success: false,
        message: "Too many LeetCode sync requests. Please wait a minute before trying again."
    },
    standardHeaders: true,
    legacyHeaders: false
});

export default dsaRateLimiter;
