import { type Request, type Response, type NextFunction } from "express";

let nextId = 1;
type Task = {
  id: number;
  title: string;
  done: boolean;
};
const tasks: Task[] = [];

export const getAllTasks = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  res.json(tasks);
};

export const getTask = (req: Request, res: Response, next: NextFunction) => {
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
};

export const createTask = (req: Request, res: Response, next: NextFunction) => {
  const { title } = req.body;

  if (!title) {
    res
      .status(400)
      .json({ error: "400 bad request, didn't provide the title of the task" });

    return;
  }

  const newTask = {
    id: nextId++,
    title: title,
    done: false,
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
};
