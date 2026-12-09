import express, { Request, Response } from "express";
import { taskRoutes } from "./routes/task-routes";
export const app = express();

app.use(express.json());
app.use("/tasks", taskRoutes);
app.get("/", (req: Request, res: Response) => {
  return res.status(200).json({
    message: "TechFlow API funcionando!",
  });
});
