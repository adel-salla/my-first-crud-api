import express, {
  type Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import tasksRouter from "./tasks.js";

const router: Router = express.Router();

router.use(tasksRouter);

router.get("/api/v1", (req: Request, res: Response, next: NextFunction) => {
  res.json({
    name: "Task API",
    version: "1.0",
    endpoints: ["/api/v1/tasks"],
  });
});

router.get(
  "/api/v1/health",
  (req: Request, res: Response, next: NextFunction) => {
    res.json({
      status: "ok",
    });
  },
);

router.use((req: Request, res: Response, next: NextFunction) => {
  res.status(404).json({ error: "404 not found" });
});

export default router;
