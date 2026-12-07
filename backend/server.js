
import dns from "node:dns";
dns.setServers(["8.8.8.8","8.8.4.4"])
import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT;



async function startServer() {
    await connectDB(); // Connect to the database before starting the server
    app.listen(PORT,()=>{
        console.log(`server running on port ${PORT}`)
    });

}

startServer();