import dns from "node:dns";
import dotenv from "dotenv";

if (process.platform === "win32") {
    dns.setServers(["8.8.8.8", "8.8.4.4"]);
}

dotenv.config({ quiet: true });

import app, { corsOriginCheck } from "./app.js";
import { createServer } from "node:http";
import connectDB from "./config/db.js";
import { Server } from "socket.io";

import socketAuth from "./middleware/socketAuth.js";
import logger from "./utils/logger.js";
import { seedDSAProblems } from "./utils/seedDSAProblems.js";

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = createServer(app);

// Configure Socket.io
const io = new Server(server, {
    cors: {
        origin: corsOriginCheck,
        credentials: true
    }
});

// Authenticate socket connections
io.use(socketAuth);

// Make io accessible inside controllers
app.set("io", io);

// Socket connection events
io.on("connection", (socket) => {
    console.log(`User connected: ${socket.user.name}`);

    socket.on("disconnect", () => {
        console.log(`User disconnected: ${socket.user.name}`);
    });
});

// Start server
const startServer = async () => {
    try {
        await connectDB();

        const seedSummary = await seedDSAProblems();
        logger.info("Curated DSA problems ready", seedSummary);

        server.listen(PORT, () => {
            logger.info(`CodeQuest server running on port ${PORT}`);
        });

        server.on("error", (error) => {
            console.error("Server error:", error.message);
            logger.error("Server error", {
                message: error.message
            });

            process.exit(1);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        logger.error("Server startup failed", {
            message: error.message
        });

        process.exit(1);
    }
};

startServer();
