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
    res.status(404).json({ error: "Invalid id" });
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

export const updateTask = (req: Request, res: Response, next: NextFunction) => {  
  const id = parseInt(req.params.id as string, 10);
  if (!id || Number.isNaN(id)) {
    res.status(404).json({ error: "404 not found" });
  }

  const { title, done } = req.body;
  if (!title && !done) {
    res
      .status(400)
      .json({ error: "400 bad request, neither title nor done were provided" });
    return;
  }

  const task = tasks.find((task) => task.id === id);
  if (!task) {
    res.status(404).json({ error: "404 task not found" });
    return;
  }

  task.done = done !== undefined ? done : task.done;
  task.title = title !== undefined ? title : task.title;

  res.json(task);
};

export const deleteTask = (req: Request, res: Response, next: NextFunction) => {
  const id = parseInt(req.params.id as string, 10);
  if (Number.isNaN(id)) {
    res.status(404).json({ error: "404, not found" });
    return;
  }

  const taskIndex = tasks.findIndex((task) => task.id === id);
  if (taskIndex === -1) {
    res.status(404).json({ error: "404, not found" });
    return;
  }

  tasks.splice(taskIndex, 1);

  res.sendStatus(204);
};
