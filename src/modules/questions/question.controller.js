import { validateQuestionPayload } from "../../validators/questionValidator.js";
import questionService from "./question.service.js";

export const createQuestion = async (req, res) => {
  try {
    const { questionText, options, correctAnswer } = req.body;

    const error = await validateQuestionPayload({ questionText, options, correctAnswer });
    if (error) {
      return res.status(400).json({ success: false, error });
    }

    const result = await questionService.createQuestion(req.body, req.user.id);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// export const getAllQuestions = async (req, res) => {
//   try {
//     const page = req.query.page || 1;
//     const limit = req.query.limit || 1;

//     const result = await questionService.getRandomQuestion(
//       req.user.id,
//       page,
//       limit
//     );

//     res.status(200).json(result);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

export const getAllQuestions = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 1;

    const result = await questionService.getPaginatedQuestions(page, limit);

    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};