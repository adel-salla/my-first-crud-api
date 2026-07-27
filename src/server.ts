import express, { type Express, type Request, type Response } from "express";

export const app: Express = express();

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
