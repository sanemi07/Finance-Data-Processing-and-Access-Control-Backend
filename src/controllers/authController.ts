import { Request, Response } from "express";
import { loginUser, registerUser } from "../services/authService";
import { loginSchema, registerSchema } from "../validation/authValidation";

export async function register(req: Request, res: Response) {
  const payload = registerSchema.parse(req.body);
  const result = await registerUser(payload);

  return res.status(201).json(result);
}

export async function login(req: Request, res: Response) {
  const payload = loginSchema.parse(req.body);
  const result = await loginUser(payload);

  return res.status(200).json(result);
}

export async function getMe(req: Request, res: Response) {
  return res.status(200).json({ user: req.user });
}
