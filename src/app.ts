import express, { Request, Response } from "express";

export const app = express();

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  return res.json({ message: "TechFlow API funcionando!" }).status(200);
});

