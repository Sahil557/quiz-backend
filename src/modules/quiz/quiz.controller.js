import quizService from "./quiz.service.js";

export const submitAnswer = async (req, res) => {
  try {
    const result = await quizService.submitAnswer(req.user.id, req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getResult = async (req, res) => {
  try {
    const result = await quizService.getResult(req.user.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
