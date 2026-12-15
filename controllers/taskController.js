const { readTasks, saveTasks } = require("../utils/fileHandler");

const getTasks = (req, res) => {
    res.status(200).json(readTasks());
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