const express = require('express');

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

module.exports = router;