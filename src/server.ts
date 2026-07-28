import express, { type Express, type Request, type Response } from "express";
import router from "./routes/index.js";

const app: Express = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(router);

export default app;
