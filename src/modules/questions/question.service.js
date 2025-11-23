import prisma from "../../database/prisma.js";

class QuestionService {
  async createQuestion(data, adminId) {
    return await prisma.question.create({
      data: {
        questionText: data.questionText,
        options: data.options,
        correctAnswer: data.correctAnswer,
        createdById: adminId
      }
    });
  }

//   async getRandomQuestion(userId, page = 1, limit = 1) {
//   page = parseInt(page);
//   limit = parseInt(limit);

//   // Get IDs of questions the user has already seen
//   const answeredOrSeen = await prisma.userTestSession.findMany({
//     where: { userId },
//     select: { questionId: true }
//   });

//   const excludeIds = answeredOrSeen.map(q => q.questionId);

//   // Get random questions excluding already seen ones
//   const questions = await prisma.question.findMany({
//     where: {
//       id: {
//         notIn: excludeIds
//       }
//     },
//     orderBy: {
//       id: 'desc' // temporary shuffle, next version use ORDER BY RAND()
//     },
//     skip: (page - 1) * limit,
//     take: limit,
//     select: {
//       id: true,
//       questionText: true,
//       options: true
//     }
//   });

//   if (questions.length === 0) {
//     return { message: "No more questions available" };
//   }

//   // Save this question as "seen"
//   await prisma.userTestSession.create({
//     data: {
//       userId,
//       questionId: questions[0].id
//     }
//   });

//   return {
//     page,
//     limit,
//     question: questions[0]
//   };
// }

async getPaginatedQuestions(page = 1, limit = 1) {
  const skip = (page - 1) * limit;

  // Count total number of questions
  const totalQuestions = await prisma.question.count();

  // Fetch paginated questions
  const questions = await prisma.question.findMany({
    skip,
    take: limit,
    orderBy: { id: "asc" }, // simple ordering
    select: {
      id: true,
      questionText: true,
      options: true
    }
  });

  return {
    page,
    limit,
    totalQuestions,
    totalPages: Math.ceil(totalQuestions / limit),
    questions
  };
}

}

export default new QuestionService();
