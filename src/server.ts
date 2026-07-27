import dotenv from "dotenv";
import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import authRouter from "./auth/route.js";
import { logger, loggerMiddleware } from "./utils/logger.js";

// Load environment variables from .env file
dotenv.config();

const app: Application = express();
const port: number = process.env.PORT ? parseInt(process.env.PORT) : 5000;

// Request logger middleware
app.use(loggerMiddleware);

// For processing URL-encoded requests
app.use(express.urlencoded({ extended: true }));

// For processing JSON requests
app.use(express.json());

// Routes
app.use("/auth", authRouter);

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Hello, World! This is the CashTrack Backend Server." });
});

app.listen(port, () => {
  logger.info(`Server is running on http://localhost:${port}`);
});

