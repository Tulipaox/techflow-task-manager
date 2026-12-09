import { Router } from "express";
import { TaskController } from "../controllers/task-controller";
import { TaskService } from "../services/task-service";

export const taskRoutes = Router();
const taskController = new TaskController(new TaskService());

taskRoutes.get("/", taskController.findAll)
taskRoutes.get("/:id", taskController.findById)
taskRoutes.post("/", taskController.create);
taskRoutes.patch("/:id", taskController.update)
taskRoutes.delete("/:id", taskController.delete)
taskRoutes.patch("/:id/status", taskController.updateStatus);
