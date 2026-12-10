import { io } from "socket.io-client";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");

let socket = null;

export const connectSocket = () => {
    if (!socket) {
        socket = io(BASE_URL, {
            withCredentials: true,
            autoConnect: false,
            transports: ["websocket", "polling"]
        });

        // Browser console connection message
        socket.on("connect", () => {
            console.log("User connected:", socket.id);
        });

        // Browser console disconnection message
        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.id);
        });

        socket.on("connect_error", (error) => {
            console.error("Socket connection failed:", error.message);
        });
    }

    if (!socket.connected) {
        socket.connect();
    }

    return socket;
};

export const disconnectSocket = () => {
    if (socket) {
        socket.disconnect();
    }
};

export const getSocket = () => socket;
