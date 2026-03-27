const { Router } = require("express");
const controller = require("./Controllers/tasks.controllers");
const router = Router();

router.get("/tasks", controller.listTasks);
router.get("/tasks/:id", controller.getTaskById);
router.post("/tasks", controller.createTasks);
router.patch("/tasks/:id", controller.updateTasks);
router.delete("/tasks/:id", controller.deleteTask);

module.exports = router;