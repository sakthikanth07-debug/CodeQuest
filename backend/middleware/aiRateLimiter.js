
import rateLimit from "express-rate-limit";

const aiRateLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 5,
    message: {
        success: false,
        message: "Too many AI requests. Please try again after one minute."
    },
    standardHeaders: true,
    legacyHeaders: false
});

export default aiRateLimiter;
