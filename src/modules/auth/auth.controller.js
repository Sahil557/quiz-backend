import { validateRegisterPayload } from "../../validators/authValidator.js";
import authService from "./auth.service.js";

export const register = async (req, res) => {
  try {
     const error = validateRegisterPayload(req.body);
    if (error) {
      return res.status(400).json({ success: false, error });
    }
    if (req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Only Admin can create users" });
    }
    const result = await authService.register(req.body, req.user);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const result = await authService.login(req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
