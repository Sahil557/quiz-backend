import express from "express";
import { createQuestion, getAllQuestions } from "./question.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { allowRoles } from "../../middlewares/role.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, allowRoles("ADMIN"), createQuestion);
router.get("/", authMiddleware, getAllQuestions);

export default router;
