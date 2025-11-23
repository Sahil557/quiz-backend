import prisma from "../database/prisma.js";

export const validateQuestionPayload = async ({ questionText, options, correctAnswer }) => {

    if (!questionText || typeof questionText !== "string" || questionText.trim() === "") {
    return "Question text is required";
  }

  if (!options || !Array.isArray(options) || options.length < 2) {
    return "At least 2 options are required";
  }

  if (!correctAnswer || typeof correctAnswer !== "string" || correctAnswer.trim() === "") {
    return "Correct answer is required";
  }

  if (!options.includes(correctAnswer)) {
    return "Correct answer must be one of the options";
  }

  const existingQuestion = await prisma.question.findFirst({
    where: {
      questionText: questionText.trim(),
    }
  });

  if (existingQuestion) {
    return "This question already exists";
  }

  return null;
};
