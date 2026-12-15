const express = require("express");
const router = express.Router();

const validateTask = require("../middleware/validateTask");
const controller = require("../controllers/taskController");

router.get("/", controller.getTasks);

router.get("/:id", controller.getTaskById);

router.post("/", validateTask, controller.createTask);

router.put("/:id", validateTask, controller.updateTask);

router.delete("/:id", controller.deleteTask);

module.exports = router;