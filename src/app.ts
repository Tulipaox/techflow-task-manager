import express from "express";
import { taskRoutes } from "./routes/task-routes";
import path from "node:path";

export const app = express();

app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public")));
app.use("/tasks", taskRoutes);