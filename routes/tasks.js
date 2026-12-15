const express = require('express');
const fs = require("fs");
const path = require("path");
const validateTask = require("../middleware/validateTask");

const filePath = path.join(__dirname, "../data/tasks.json");

const router = express.Router();

const tasks =  require("../data/tasks.json");

router.get('/', (req, res) => {
    res.json(tasks);
});
router.get("/:id", (req, res) => {
    const id = req.params.id;
    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.status(200).json(task);
});

router.post("/", validateTask, (req, res) => {
    const newTask = {
        ...req.body,
        id: Date.now().toString()
    };

    tasks.push(newTask);

    fs.writeFileSync(
        filePath,
        JSON.stringify(tasks, null, 2)
    );

    res.status(201).json(newTask);
});
router.put("/:id", validateTask, (req, res) => {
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

    fs.writeFileSync(
        filePath,
        JSON.stringify(tasks, null, 2)
    );

    res.status(200).json(tasks[index]);
});
router.delete("/:id", (req, res) => {
    const id = req.params.id;
    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks.splice(index, 1);

    fs.writeFileSync(
        filePath,
        JSON.stringify(tasks, null, 2)
    );

    res.status(200).json({
        message: "Task deleted successfully"
    });
});
module.exports = router;