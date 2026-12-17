const { readTasks, saveTasks } = require("../utils/fileHandler");

const getTasks = (req, res) => {
    let tasks = readTasks();

    const { status, priority, course, search } = req.query;

    if (status) {
        tasks = tasks.filter(task =>
            task.status?.toLowerCase() === status.toLowerCase()
        );
    }

    if (priority) {
        tasks = tasks.filter(task =>
            task.priority?.toLowerCase() === priority.toLowerCase()
        );
    }

    if (course) {
        tasks = tasks.filter(task =>
            task.course?.toLowerCase() === course.toLowerCase()
        );
    }

    if (search) {
        tasks = tasks.filter(task =>
            task.title?.toLowerCase().includes(search.toLowerCase())
        );
    }
if (req.query.page !== undefined || req.query.limit !== undefined) {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    if (!Number.isInteger(page) || !Number.isInteger(limit)
        || page < 1 || limit < 1) {
        return res.status(400).json({
            message: "Page and limit must be positive integers"
        });
    }

    const start = (page - 1) * limit;
    const end = start + limit;

    return res.status(200).json({
        page: page,
        limit: limit,
        totalTasks: tasks.length,
        totalPages: Math.ceil(tasks.length / limit),
        tasks: tasks.slice(start, end)
    });
}
    res.status(200).json(tasks);
};

const getTaskById = (req, res) => {
    const tasks = readTasks();
    const task = tasks.find(task => task.id === req.params.id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.status(200).json(task);
};

const createTask = (req, res) => {
    const tasks = readTasks();

    const newTask = {
        ...req.body,
        id: Date.now().toString()
    };

    tasks.push(newTask);
    saveTasks(tasks);

    res.status(201).json(newTask);
};

const updateTask = (req, res) => {
    const tasks = readTasks();
    const id = req.params.id;
    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks[index] = {
        ...tasks[index],
        ...req.body,
        id: id
    };

    saveTasks(tasks);

    res.status(200).json(tasks[index]);
};

const deleteTask = (req, res) => {
    const tasks = readTasks();
    const index = tasks.findIndex(task => task.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks.splice(index, 1);
    saveTasks(tasks);

    res.status(200).json({
        message: "Task deleted successfully"
    });
};

module.exports = {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};