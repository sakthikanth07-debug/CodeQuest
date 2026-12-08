
import { io } from "socket.io-client";

let socket = null;

export const connectSocket = () => {
    if (!socket) {
        socket = io("http://localhost:5000", {
            withCredentials: true,
            autoConnect: false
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
