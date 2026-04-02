import { Role, UserStatus } from "@prisma/client";

declare global {
  namespace Express {
    interface UserPayload {
      id: string;
      email: string;
      role: Role;
      status: UserStatus;
      name: string;
    }

    interface Request {
      user?: UserPayload;
    }
  }
}

export {};
