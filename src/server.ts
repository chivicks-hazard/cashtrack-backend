import dotenv from "dotenv";
import express, {
  type Application,
  type Request,
  type Response,
} from "express";

// Load environment variables from .env file
dotenv.config();

const app: Application = express();
const port: number = process.env.PORT ? parseInt(process.env.PORT) : 5000;

// For processing URL-encoded requests
app.use(express.urlencoded({ extended: true }));

// For processing JSON requests
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Hello, World! This is the CashTrack Backend Server." });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
