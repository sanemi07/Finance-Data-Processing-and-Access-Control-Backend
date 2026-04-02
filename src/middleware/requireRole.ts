import { NextFunction, Request, Response } from "express";
import { Role } from "@prisma/client";
import { AppError } from "./errorHandler";

export function requireRole(allowedRoles: Role[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError("Authentication required", 401));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new AppError("You do not have permission to do that", 403));
    }

    return next();
  };
}
