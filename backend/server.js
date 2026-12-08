
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import "dotenv/config";

import app from "./app.js";
import { createServer } from "node:http";
import connectDB from "./config/db.js";
import { Server } from "socket.io";

import socketAuth from "./middleware/socketAuth.js";
import logger from "./utils/logger.js";

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = createServer(app);

// Configure Socket.io
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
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

        server.listen(PORT, () => {
            logger.info(`CodeQuest server running on port ${PORT}`);
        });

        server.on("error", (error) => {
            logger.error("Server error", {
                message: error.message
            });

            process.exit(1);
        });

    } catch (error) {

        logger.error("Server startup failed", {
            message: error.message
        });

        process.exit(1);
    }
};

startServer();