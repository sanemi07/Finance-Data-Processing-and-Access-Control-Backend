import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import { Role, UserStatus } from "@prisma/client";
import { prisma } from "../prisma/client";
import { env } from "../utils/env";
import { AppError } from "../middleware/errorHandler";

export async function registerUser(input: {
  name: string;
  email: string;
  password: string;
  role?: Role;
}) {
  const existingUser = await prisma.user.findUnique({
    where: { email: input.email.toLowerCase() }
  });

  if (existingUser) {
    throw new AppError("Email is already in use", 409);
  }

  const password = await bcrypt.hash(input.password, 10);

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email.toLowerCase(),
      password,
      role: input.role ?? Role.VIEWER,
      status: UserStatus.ACTIVE
    }
  });

  return buildAuthResponse(user);
}

export async function loginUser(input: { email: string; password: string }) {
  const user = await prisma.user.findUnique({
    where: { email: input.email.toLowerCase() }
  });

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const passwordMatches = await bcrypt.compare(input.password, user.password);

  if (!passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }

  if (user.status !== UserStatus.ACTIVE) {
    throw new AppError("User is inactive", 403);
  }

  return buildAuthResponse(user);
}

function buildAuthResponse(user: {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
}) {
  const signOptions: SignOptions = {
    subject: user.id
  };

  if (env.JWT_EXPIRES_IN) {
    signOptions.expiresIn = env.JWT_EXPIRES_IN as SignOptions["expiresIn"];
  }

  const token = jwt.sign(
    {
      email: user.email,
      role: user.role,
      status: user.status,
      name: user.name
    },
    env.JWT_SECRET,
    signOptions
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status
    }
  };
}
