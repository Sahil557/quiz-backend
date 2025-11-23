import prisma from "../../database/prisma.js";

class QuizService {
  async submitAnswer(userId, data) {
    const { questionId, userAnswer } = data;

    const question = await prisma.question.findUnique({
      where: { id: questionId }
    });

    if (!question) throw new Error("Question not found");

    const alreadyAnswered = await prisma.quiz.findFirst({
        where: {
        userId,
        questionId
        }
    });

    if (alreadyAnswered) {
        throw new Error("You already answered this question");
    }

    const isCorrect = question.correctAnswer === userAnswer;

    await prisma.quiz.create({
      data: {
        userId,
        questionId,
        userAnswer,
        isCorrect
      }
    });

    return {
      success: isCorrect,
      correctAnswer: question.correctAnswer
    };
  }

  async getResult(userId) {
    const attempts = await prisma.quiz.findMany({
      where: { userId }
    });

    const total = attempts.length;
    const correct = attempts.filter(a => a.isCorrect).length;

    return { total, correct };
  }
}

export default new QuizService();
