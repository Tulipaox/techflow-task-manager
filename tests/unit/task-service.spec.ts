import { describe, it, expect, beforeEach } from "vitest";
import { TaskService } from "../../src/services/task-service";

describe("TaskService", () => {
  let taskService: TaskService;

  beforeEach(() => {
    taskService = new TaskService();
  });

  it("should be able to create a task", () => {
    const title = "Estudar Vitest";
    const description = "Aprender testes unitários";

    const task = taskService.create(title, description);

    expect(task.id).toBeDefined();
    expect(task.title).toBe(title);
    expect(task.description).toBe(description);
    expect(task.status).toBe("todo");
    expect(task.createdAt).toBeInstanceOf(Date);
  });

  it("should be able to list all tasks", () => {
    taskService.create("Tarefa 1", "Descrição 1");
    taskService.create("Tarefa 2", "Descrição 2");

    const tasks = taskService.findAll();

    expect(tasks).toHaveLength(2);
  });

  it("should return an empty task list", () => {
    const tasks = taskService.findAll();

    expect(tasks).toHaveLength(0);
  });

  it("should be able to find a task by id", () => {
    const task = taskService.create("Estudar Node", "Aprender Backend");

    const taskFound = taskService.findById(task.id);

    expect(taskFound).toEqual(task);
  });

  it("should return undefined when task does not exist", () => {
    const task = taskService.findById("invalid-id");

    expect(task).toBeUndefined();
  });
  it("should be able to update a task", () => {
    const task = taskService.create("Estudar Node", "Aprender Backend");

    const newTitle = "Estudar GitHub Actions";
    const newDescription = "Aprender CI/CD";

    const updatedTask = taskService.update(task.id, newTitle, newDescription);

    expect(updatedTask?.title).toBe(newTitle);
    expect(updatedTask?.description).toBe(newDescription);
    expect(updatedTask?.id).toBe(task.id);
  });

  it("should not be able to update a nonexistent task", () => {
    const newTitle = "Estudar GitHub Actions";
    const newDescription = "Aprender CI/CD";
    const invalidId = "invalid-id";

    const updatedTask = taskService.update(invalidId, newTitle, newDescription);

    expect(updatedTask).toBeUndefined();
  });

  it("should be able to delete a task", () => {
    const task = taskService.create("Estudar Node", "Aprender Backend");

    const deletedTask = taskService.delete(task.id);

    expect(deletedTask).toBe(true);
    expect(taskService.findById(task.id)).toBeUndefined();
    expect(taskService.findAll()).toHaveLength(0);
  });

  it("should not be able to delete a nonexistent task", () => {
    const invalidId = "invalid-id";

    const deletedTask = taskService.delete(invalidId);

    expect(deletedTask).toBe(false);
  });

  it("should be able to update task status", () => {
    const task = taskService.create("Estudar Node", "Aprender Backend");

    const updatedTask = taskService.updateStatus(task.id, "done");

    expect(updatedTask?.status).toBe("done");
  });

  it("should not be able to update status of a nonexistent task", () => {
    const invalidId = "invalid-id";

    const updatedTask = taskService.updateStatus(invalidId, "done");

    expect(updatedTask).toBeUndefined();
  });

  it("should create a task with default priority", () => {
    const title = "Estudar Vitest";
    const description = "Aprender testes unitários";

    const task = taskService.create(title, description);

    expect(task.priority).toBe("medium")
  });

    it("should create a task with high priority", () => {
    const title = "Estudar Vitest";
    const description = "Aprender testes unitários";
    const priority = "high"
    const task = taskService.create(title, description, priority);

    expect(task.priority).toBe("high")
  });

  it("should update task priority", () => {
     const task = taskService.create("Estudar Node", "Aprender Backend");

    const newTitle = "Estudar GitHub Actions";
    const newDescription = "Aprender CI/CD";
    const priority = "high"
    const updatedTask = taskService.update(task.id, newTitle, newDescription, priority);

    expect(updatedTask?.priority).toBe("high")
});

  it("should preserve priority when not provided", () => {
    const task = taskService.create("Estudar Node", "Aprender Backend", "high");

    const newTitle = "Estudar GitHub Actions";
    const newDescription = "Aprender CI/CD";
    const updatedTask = taskService.update(task.id, newTitle, newDescription);
    
    expect(updatedTask?.title).toBe("Estudar GitHub Actions")
    expect(updatedTask?.description).toBe("Aprender CI/CD")
    expect(updatedTask?.priority).toBe("high")
});
});
