import express from "express";

import {
    getProblem,
    addProblem,
    updateProblem,
    deleteProblem,
    registerStudent,
    loginStudent,
    logoutStudent,
    getProfile
} from "../controller/problemController.js";

import validateSchema from "../middleware/validateSchema.js";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// PROFILE
router.get("/profile", authMiddleware, getProfile);

// PROBLEM ROUTES
router.get("/", getProblem);

router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("image"),
    validateSchema,
    addProblem
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("image"),
    validateSchema,
    updateProblem
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteProblem
);

// AUTHENTICATION ROUTES
router.post("/login", loginStudent);
router.post("/register", registerStudent);
router.post("/logout", logoutStudent);

export default router;
