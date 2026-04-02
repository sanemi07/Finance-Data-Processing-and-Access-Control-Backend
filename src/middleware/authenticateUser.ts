import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../utils/env";
import { AppError } from "./errorHandler";

type JwtPayload = {
  sub: string;
  email: string;
  role: "VIEWER" | "ANALYST" | "ADMIN";
  status: "ACTIVE" | "INACTIVE";
  name: string;
};

export function authenticateUser(req: Request, _res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return next(new AppError("Authentication required", 401));
  }

  const token = authHeader.slice("Bearer ".length);

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;

    req.user = {
      id: decoded.sub,
      email: decoded.email,
      role: decoded.role,
      status: decoded.status,
      name: decoded.name
    };

    if (req.user.status !== "ACTIVE") {
      return next(new AppError("User is inactive", 403));
    }

    return next();
  } catch (_error) {
    return next(new AppError("Invalid or expired token", 401));
  }
}
