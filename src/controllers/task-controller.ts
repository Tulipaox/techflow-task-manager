import { Request, Response } from "express";
import { TaskService } from "../services/task-service";
import {
  createStatusSchema,
  createTaskSchema,
  updateTaskSchema,
} from "../schemas/task-schema";
import { ZodError } from "zod";

export class TaskController {
  constructor(private taskService: TaskService) {}

  private notFound(res: Response) {
    return res.status(404).json({
      message: "Not found!",
    });
  }

  private badRequest(res: Response, error: ZodError) {
    return res.status(400).json({
      message: "Dados inválidos",
      errors: error.issues,
    });
  }

  create = (req: Request, res: Response) => {
    const result = createTaskSchema.safeParse(req.body);

    if (!result.success) {
      return this.badRequest(res, result.error);
    }

    const { title, description, priority } = result.data;
    const task = this.taskService.create(title, description, priority);
    return res.status(201).json(task);
  };

  findAll = (req: Request, res: Response) => {
    const list = this.taskService.findAll();

    return res.status(200).json(list);
  };

  findById = (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const task = this.taskService.findById(id);

    if (!task) {
      return this.notFound(res);
    }
    return res.status(200).json(task);
  };

  update = (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const result = updateTaskSchema.safeParse(req.body);

    if (!result.success) {
      return this.badRequest(res, result.error);
    }

    const { title, description, priority } = result.data;
    const task = this.taskService.update(id, title, description, priority);

    if (!task) {
      return this.notFound(res);
    }
    return res.status(200).json(task);
  };

  delete = (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const task = this.taskService.delete(id);

    if (!task) {
      return this.notFound(res);
    }

    return res.status(204).send();
  };

  updateStatus = (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const result = createStatusSchema.safeParse(req.body);

    if (!result.success) {
      return this.badRequest(res, result.error);
    }

    const task = this.taskService.updateStatus(id, result.data.status);

    if (!task) {
      return this.notFound(res);
    }

    return res.status(200).json(task);
  };
}
