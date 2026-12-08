
import logger from "./logger.js";

const emitActivity = (req, activity) => {
    try {
        // Get the Socket.io instance
        const io = req.app.get("io");

        // Verify that the request has an authenticated student
        if (!req.user?.id) {
            logger.warn("Activity not emitted: User not authenticated");
            return;
        }

        if (!io) {
            logger.error("Activity not emitted: Socket.io unavailable");
            return;
        }

        // Build activity using authenticated user information
        const activityData = {
            type: activity.type,
            message: activity.message,

            user: {
                id: req.user.id,
                name: req.user.name,
                role: req.user.role
            },

            timestamp: new Date()
        };

        // Broadcast activity to connected users
        io.emit("workspace:activity", activityData);

        // Record activity in Winston audit log
        logger.info("Workspace activity", {
            userId: req.user.id,
            userName: req.user.name,
            activityType: activity.type,
            message: activity.message
        });

    } catch (error) {
        logger.error("Failed to emit workspace activity", {
            error: error.message
        });
    }
};

export default emitActivity;
