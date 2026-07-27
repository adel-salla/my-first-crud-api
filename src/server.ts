import express, { type Express, type Request, type Response } from "express";

export const app: Express = express();

type Tasks = {
  id: number;
  title: string;
  done: boolean;
};

const tasks: Tasks[] = [
  { id: 1, title: "task1", done: false },
  { id: 2, title: "task2", done: true },
  { id: 3, title: "task3", done: false },
];

app.get("/api/v1", (req: Request, res: Response) => {
  res.json({
    name: "Task API",
    version: "1.0",
    endpoints: ["/api/v1/tasks"],
  });
});

app.get("/api/v1/health", (req: Request, res: Response) => {
  res.json({
    status: "ok",
  });
});

app.get("/api/v1/tasks", (req: Request, res: Response) => {
  res.json(tasks);
});

app.get("/api/v1/tasks/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string, 10);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const task = tasks.find((task) => task.id === id);
  if (!task) {
    res.status(404).json({ error: `Task ${id} not found` });
    return;
  }

  res.json(task);
});
