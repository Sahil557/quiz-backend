import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import { setupSwagger } from "./config/swagger.js";

import authRoutes from "./modules/auth/auth.routes.js";
import questionRoutes from "./modules/questions/question.routes.js";
import quizRoutes from "./modules/quiz/quiz.routes.js";

const app = express();
app.use(express.json());
app.use(cors());

setupSwagger(app);

app.use("/auth", authRoutes);
app.use("/questions", questionRoutes);
app.use("/quiz", quizRoutes);

export default app;
