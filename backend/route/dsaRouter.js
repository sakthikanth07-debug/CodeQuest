import express from "express";
import jwt from "jsonwebtoken";
import authMiddleware from "../middleware/authMiddleware.js";
import dsaRateLimiter from "../middleware/dsaRateLimiter.js";
import {
    getDSAProblems,
    getDSAProblemById,
    connectLeetCodeAccount,
    getLeetCodeAccount,
    disconnectLeetCodeAccount,
    getDSAProgress,
    syncDSAProgress,
    importHistoricalProgress,
    verifyProblemFallback,
    getDSAStats
} from "../controller/dsaController.js";

const router = express.Router();

// Optional JWT check for public problem catalog so logged-in users receive their completion state
const optionalAuth = (req, res, next) => {
    const token = req.cookies?.token;
    if (!token) return next();

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
        req.user = null;
    }
    next();
};

// Curated problem collection
router.get("/problems", optionalAuth, getDSAProblems);
router.get("/problems/:id", optionalAuth, getDSAProblemById);

// Protected LeetCode account & progress routes
router.post("/connect", authMiddleware, dsaRateLimiter, connectLeetCodeAccount);
router.get("/account", authMiddleware, getLeetCodeAccount);
router.delete("/disconnect", authMiddleware, disconnectLeetCodeAccount);

router.get("/progress", authMiddleware, getDSAProgress);
router.post("/sync", authMiddleware, dsaRateLimiter, syncDSAProgress);
router.post("/import-history", authMiddleware, importHistoricalProgress);
router.post("/verify", authMiddleware, verifyProblemFallback);
router.get("/stats", authMiddleware, getDSAStats);

export default router;
