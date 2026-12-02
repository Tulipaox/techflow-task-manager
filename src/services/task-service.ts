
import { randomUUID } from "node:crypto";
import { Task, TaskStatus } from "../models/task";

export class TaskService {
  private tasks: Task[] = [];

  create(title: string, description: string): Task {
    const task: Task = {
      id: randomUUID(),
      description,
      title,
      status: "todo",
      createdAt: new Date(),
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

  update(id: string, title: string, description: string): Task | undefined {
    const taskById = this.findById(id);

    if (!taskById) {
      return undefined;
    }
    taskById.title = title;
    taskById.description = description;

    return taskById;
  }

  delete(id: string): boolean {
    const taskById = this.findById(id)

    if(!taskById){
        return false
    }

    this.tasks = this.tasks.filter((task) => task.id !== id);

    return true
}

    updateStatus(id: string, status: TaskStatus): Task| undefined {
        const taskById = this.findById(id)

        if(!taskById){
            return undefined
        }
        taskById.status = status
        return taskById
    }
}
