import { Request, Response } from "express";
import { TaskService } from "../services/task-service";

export class TaskController {
  constructor(private taskService: TaskService) {}

  private notFound(res: Response) {
    return res.status(404).json({
      message: "Not found!",
    });
  }

  create = (req: Request, res: Response) => {
    const { title, description } = req.body;
    const task = this.taskService.create(title, description);

    return res.status(201).json(task);
  };

  findAll = (req: Request, res: Response) => {
    const list = this.taskService.findAll();

    return res.status(200).json(list);
  };

  task = (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const task = this.taskService.findById(id);

    if (!task) {
      return res.status(404).json({ message: "Not found!" });
    }
    return res.status(200).json(task);
  };

  update = (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const { title, description } = req.body;

    const updateTask = this.taskService.update(id, title, description);

    if (!updateTask) {
      return res.status(404).json({ message: "Not found!" });
    }

    return res.status(200).json(updateTask);
  };

  delete = (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const task = this.taskService.delete(id);

    if (!task) {
      return res.status(404).json({ message: "Not found!" });
    }

    return res.status(200).send();
  };

  updateStatus = (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;

    const task = this.taskService.updateStatus(id, status);

    if (!task) {
      return this.notFound(res);
    }
    return res.status(200).json(task);
  };
}
