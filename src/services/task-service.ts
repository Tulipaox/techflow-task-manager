import { randomUUID } from "node:crypto";
import { Task, TaskStatus, TaskPriority } from "../models/task";

export class TaskService {
  private tasks: Task[] = [];

  create(
    title: string,
    description: string,
    priority: TaskPriority = "medium",
  ): Task {
    const task: Task = {
      id: randomUUID(),
      description,
      title,
      status: "todo",
      createdAt: new Date(),
      priority,
    };

    this.tasks.push(task);
    return task;
  }

  findAll(): Task[] {
    return this.tasks;
  }

  findById(id: string): Task | undefined {
    const taskById = this.tasks.find((task) => task.id === id);

    return taskById;
  }

  update(
    id: string,
    title: string,
    description: string,
    priority?: TaskPriority,
  ): Task | undefined {
    const taskById = this.findById(id);

    if (!taskById) {
      return undefined;
    }
    taskById.title = title;
    taskById.description = description;
    taskById.priority = priority ?? taskById.priority;

    return taskById;
  }

  delete(id: string): boolean {
    const taskById = this.findById(id);

    if (!taskById) {
      return false;
    }

    this.tasks = this.tasks.filter((task) => task.id !== id);

    return true;
  }

  updateStatus(id: string, status: TaskStatus): Task | undefined {
    const taskById = this.findById(id);

    if (!taskById) {
      return undefined;
    }
    taskById.status = status;
    return taskById;
  }
}
