import winston from "winston";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logsDirectory = path.join(__dirname, "..", "logs");

fs.mkdirSync(logsDirectory, { recursive: true });

const logger = winston.createLogger({
    level: "info",

    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),

    transports: [
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.simple()
            )
        }),

        new winston.transports.File({
            filename: path.join(logsDirectory, "combined.log")
        }),

        new winston.transports.File({
            filename: path.join(logsDirectory, "error.log"),
            level: "error"
        })
    ]
});

export default logger;
