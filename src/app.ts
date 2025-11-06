import express from "express";
import type { Express } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import { errorHandler } from "./middleware/errorHandler.js";
import routes from "./routes/index.js";

dotenv.config();

const app: Express = express();

// Middleware
app.use(cors()); // Enables cross-origin requests
app.use(helmet()); // add security headers
app.use(morgan("dev")); // logs requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/v1", routes);

// Error handling
app.use(errorHandler);

export default app;
