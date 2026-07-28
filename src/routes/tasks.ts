import express, { type Router, type Request, type Response } from "express";
import {
  createTask,
  deleteTask,
  getAllTasks,
  getTask,
  updateTask,
} from "../controllers/tasks.js";

const router: Router = express.Router();

router.route("/api/v1/tasks").get(getAllTasks).post(createTask);
router
  .route("/api/v1/tasks/:id")
  .get(getTask)
  .put(updateTask)
  .delete(deleteTask);

export default router;
