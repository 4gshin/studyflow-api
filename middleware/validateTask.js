const validateTask = (req, res, next) => {
    const { title, description, course, assignee, priority, status } = req.body || {};

    if (req.method === "POST") {
        if (![title, description, course, assignee].every(
            value => typeof value === "string" && value.trim()
        )) {
            return res.status(400).json({
                message: "Title, description, course and assignee are required"
            });
        }
    }

    const validPriorities = ["Low", "Medium", "High"];
    const validStatuses = ["Pending", "In Progress", "Completed"];

    if ((req.method === "POST" || priority !== undefined)
        && !validPriorities.includes(priority)) {
        return res.status(400).json({
            message: "Invalid priority. Use Low, Medium or High"
        });
    }

    if ((req.method === "POST" || status !== undefined)
        && !validStatuses.includes(status)) {
        return res.status(400).json({
            message: "Invalid status. Use Pending, In Progress or Completed"
        });
    }

    const fields = ["title", "description", "course", "assignee", "due_date"];

    for (const field of fields) {
        const value = req.body?.[field];

        if (value !== undefined &&
            (typeof value !== "string" || !value.trim())) {
            return res.status(400).json({
                message: `${field} must be a non-empty string`
            });
        }
    }

    if (!req.body || typeof req.body !== "object" ||
        Array.isArray(req.body) || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            message: "A valid request body is required"
        });
    }

    next();
};

module.exports = validateTask;