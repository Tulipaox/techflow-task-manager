import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "../../src/app";

describe("Task Routes", () => {
  it("should be able to create a task", async () => {
    const response = await request(app).post("/tasks").send({
      title: "Estudar Supertest",
      description: "Aprender testes de integração",
    });

    expect(response.status).toBe(201);
    expect(response.body.id).toBeDefined();
    expect(response.body.status).toBe("todo");
  });

  it("should not be able to create a task with invalid data", async () => {
    const response = await request(app).post("/tasks").send({
      title: "",
      description: "Aprender Supertest",
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Dados inválidos");
  });

  it("should be able to list all tasks", async () => {
    const createdTask = await request(app).post("/tasks").send({
      title: "Estudar Node",
      description: "Aprender Backend",
    });

    expect(createdTask.status).toBe(201);

    const response = await request(app).get("/tasks");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: createdTask.body.id }),
      ]),
    );
  });

  it("should be able to find a task by id", async () => {
    const createdTask = await request(app).post("/tasks").send({
      title: "Estudar GitHub Actions",
      description: "Aprender CI/CD",
    });

    const id = createdTask.body.id;

    const response = await request(app).get(`/tasks/${id}`);

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(id);
    expect(response.body.title).toBe("Estudar GitHub Actions");
  });

  it("should not be able to find a nonexistent task", async () => {
    const response = await request(app).get("/tasks/invalid-id");

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Not found!");
  });

  it("should be able to update a task", async () => {
    const createdTask = await request(app).post("/tasks").send({
      title: "Estudar Node",
      description: "Aprender Backend",
    });

    const id = createdTask.body.id;

    const response = await request(app).patch(`/tasks/${id}`).send({
      title: "Estudar GitHub Actions",
      description: "Aprender CI/CD",
    });

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(id);
    expect(response.body.title).toBe("Estudar GitHub Actions");
    expect(response.body.description).toBe("Aprender CI/CD");
  });

  it("should be able to update task status", async () => {
    const createdTask = await request(app).post("/tasks").send({
      title: "Estudar Node",
      description: "Aprender Backend",
    });

    const id = createdTask.body.id;

    const response = await request(app).patch(`/tasks/${id}/status`).send({
      status: "done",
    });

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("done");
  });

  it("should be able to delete a task", async () => {
    const createdTask = await request(app).post("/tasks").send({
      title: "Estudar Node",
      description: "Aprender Backend",
    });

    const id = createdTask.body.id;

    const response = await request(app).delete(`/tasks/${id}`);

    expect(response.status).toBe(204);

    const taskFound = await request(app).get(`/tasks/${id}`);

    expect(taskFound.status).toBe(404);
  });

  it("should not be able to delete a nonexistent task", async () => {
    const response = await request(app).delete("/tasks/invalid-id");

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Not found!");
  });
  it("should create a task with default priority", async () => {
    const response = await request(app).post("/tasks").send({
      title: "Estudar Supertest",
      description: "Aprender testes de integração",
    });

    expect(response.status).toBe(201);
    expect(response.body.id).toBeDefined();
    expect(response.body.priority).toBe("medium");
  });
  it("should create a task with high priority", async () => {
    const response = await request(app).post("/tasks").send({
      title: "Estudar Supertest",
      description: "Aprender testes de integração",
      priority: "high",
    });

    expect(response.status).toBe(201);
    expect(response.body.priority).toBe("high");
  });

  it("should reject an invalid task priority", async () => {
    const response = await request(app).post("/tasks").send({
      title: "Estudar Supertest",
      description: "Aprender testes de integração",
      priority: "urgent",
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Dados inválidos");
  });

  it("should update task priority", async () => {
    const response = await request(app).post("/tasks").send({
      title: "Estudar Supertest",
      description: "Aprender testes de integração",
      priority: "low",
    });
    const { id } = response.body;

    const responseUptade = await request(app).patch(`/tasks/${id}`).send({
      title: "Estudar GitHub Actions",
      description: "Aprender CI/CD",
      priority: "high",
    });

    expect(responseUptade.status).toBe(200);
    expect(responseUptade.body.priority).toBe("high");
  });

  it("should preserve priority when not provided", async () => {
        const response = await request(app).post("/tasks").send({
      title: "Estudar Supertest",
      description: "Aprender testes de integração",
      priority: "high",
    });
    const { id } = response.body;

    const responseUptade = await request(app).patch(`/tasks/${id}`).send({
      title: "Estudar GitHub Actions",
      description: "Aprender CI/CD",
    });

    expect(responseUptade.status).toBe(200);
    expect(responseUptade.body.priority).toBe("high");
});
});
