import { Router } from "express";
import { login } from "./index.js";

const authRouter = Router();

authRouter.post("/login", login);

export default authRouter;
