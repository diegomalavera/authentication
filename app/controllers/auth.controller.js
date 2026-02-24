import { Router } from "express";
import * as authService from "../services/auth.service.js";

const login = async (request, response) => {
  try {
    const data = await authService.login(request.body);
    response.json(data);
  } catch (error) {
    response.status(400).json({ message: error.message });
  }
};

const authRouter = Router();
authRouter.post("/login", login);

export default authRouter;
