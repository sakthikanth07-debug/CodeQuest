
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";

const socketAuth = (socket, next) => {
    try {
        const cookieHeader = socket.handshake.headers.cookie || "";

        const token = cookieHeader
            .split(";")
            .map((item) => item.trim())
            .find((item) => item.startsWith("token="))
            ?.substring(6);

        if (!token) {
            logger.warn("Socket authentication failed: Token missing");

            return next(new Error("Authentication required"));
        }

        const decoded = jwt.verify(
            decodeURIComponent(token),
            process.env.JWT_SECRET
        );

        socket.user = {
            id: decoded.id,
            name: decoded.name,
            role: decoded.role
        };

        logger.info("Socket authentication successful", {
            userId: socket.user.id,
            userName: socket.user.name
        });

        next();

    } catch (error) {
        logger.warn("Socket authentication failed", {
            message: error.message
        });

        next(new Error("Invalid or expired token"));
    }
};

export default socketAuth;
