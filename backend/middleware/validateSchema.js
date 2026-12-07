
function validateSchema(req, res, next) {

    let { title, body, userId } = req.body;

    // Convert userId from string to number (FormData)
    userId = Number(userId);

    if (
        typeof title !== "string" ||
        typeof body !== "string" ||
        !Number.isInteger(userId)
    ) {
        return res.status(400).json({
            message: "Enter valid credentials"
        });
    }

    if (
        title.trim() === "" ||
        body.trim() === "" ||
        title.trim().length < 3 ||
        title.trim().length > 100 ||
        body.trim().length < 5 ||
        body.trim().length > 1000 ||
        userId < 1
    ) {
        return res.status(400).json({
            message: "Invalid input"
        });
    }

    // Sanitize input
    req.body = {
        title: title.trim(),
        body: body.trim(),
        userId: userId
    };

    next();
}

export default validateSchema;
