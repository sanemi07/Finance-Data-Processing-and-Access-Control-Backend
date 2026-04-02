import { Router } from "express";
import { getMe, login, register } from "../controllers/authController";
import { asyncHandler } from "../middleware/asyncHandler";
import { authenticateUser } from "../middleware/authenticateUser";

const router = Router();

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             name: Riya Sen
 *             email: riya@example.com
 *             password: Password123!
 *             role: VIEWER
 *     responses:
 *       201:
 *         description: User created
 *       409:
 *         description: Email already exists
 */
router.post("/register", asyncHandler(register));

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login and receive a JWT token
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             email: admin@zorvyn.local
 *             password: Password123!
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post("/login", asyncHandler(login));

/**
 * @swagger
 * /api/auth/me:
 *   get:
 *     summary: Get the current user
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Current user profile
 */
router.get("/me", authenticateUser, asyncHandler(getMe));

export default router;
