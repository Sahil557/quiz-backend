import express from "express";
import { submitAnswer, getResult } from "./quiz.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/submit", authMiddleware, submitAnswer);
router.get("/result", authMiddleware, getResult);

export default router;
