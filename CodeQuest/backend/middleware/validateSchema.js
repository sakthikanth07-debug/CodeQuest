
function validateSchema(req, res, next) {
    const { title, topic, description, difficulty } = req.body;

    // Check required fields and data types
    if (
        typeof title !== "string" ||
        typeof topic !== "string" ||
        typeof description !== "string" ||
        typeof difficulty !== "string"
    ) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    // Check empty fields
    if (
        title.trim() === "" ||
        topic.trim() === "" ||
        description.trim() === "" ||
        difficulty.trim() === ""
    ) {
        return res.status(400).json({
            message: "All fields cannot be empty"
        });
    }

    // Check title length
    if (title.trim().length < 3) {
        return res.status(400).json({
            message: "Title must contain at least 3 characters"
        });
    }

    // Check description length
    if (description.trim().length < 10) {
        return res.status(400).json({
            message: "Description must contain at least 10 characters"
        });
    }

    // Check difficulty
    if (!["Easy", "Medium", "Hard"].includes(difficulty)) {
        return res.status(400).json({
            message: "Invalid difficulty"
        });
    }

    next();
}

export default validateSchema;
