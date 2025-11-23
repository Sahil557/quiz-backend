import { z } from "zod";

export const createQuestionSchema = z.object({
  questionText: z.string().min(5, "Question text must be at least 5 characters"),
  options: z
    .array(z.string().min(1, "Option cannot be empty"))
    .min(2, "At least 2 options are required"),
  correctAnswer: z.string().min(1, "Correct answer is required")
}).refine((data) => data.options.includes(data.correctAnswer), {
  message: "Correct answer must be one of the options",
  path: ["correctAnswer"]
});
