import express, { type Router, type Request, type Response } from "express";
import { createTask, getAllTasks, getTask } from "../controllers/tasks.js";

const router: Router = express.Router();

router.route("/api/v1/tasks").get(getAllTasks).post(createTask);
router.get("/api/v1/tasks/:id", getTask);

export default router;
