import express, { type Express, type Request, type Response } from "express";
import swaggerUi from "swagger-ui-express";
import router from "./routes/index.js";
import { readFile } from "node:fs/promises";

const app: Express = express();

const data = await readFile("./src/openapi.json", "utf8");
const swaggerDocument = JSON.parse(data);
app.use("/api/v1/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(router);

export default app;
