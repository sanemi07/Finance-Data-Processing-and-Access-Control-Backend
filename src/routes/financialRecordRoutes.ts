import { Router } from "express";
import {
  createRecord,
  deleteRecord,
  getRecordById,
  getRecords,
  updateRecord
} from "../controllers/financialRecordController";
import { asyncHandler } from "../middleware/asyncHandler";
import { authenticateUser } from "../middleware/authenticateUser";
import { requireRole } from "../middleware/requireRole";

const router = Router();

/**
 * @swagger
 * /api/records:
 *   get:
 *     summary: List financial records
 *     tags: [Financial Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [INCOME, EXPENSE]
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Paginated record list
 *   post:
 *     summary: Create a financial record
 *     tags: [Financial Records]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             amount: 4200
 *             type: EXPENSE
 *             category: Operations
 *             date: 2026-03-20T10:00:00.000Z
 *             notes: Vendor reimbursement
 *     responses:
 *       201:
 *         description: Record created
 *       403:
 *         description: Admin access required
 */
router.get("/", authenticateUser, asyncHandler(getRecords));
router.post("/", authenticateUser, requireRole(["ADMIN"]), asyncHandler(createRecord));

/**
 * @swagger
 * /api/records/{id}:
 *   get:
 *     summary: Get one financial record
 *     tags: [Financial Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Record details
 *   put:
 *     summary: Update a financial record
 *     tags: [Financial Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             amount: 5000
 *             notes: Updated note
 *     responses:
 *       200:
 *         description: Record updated
 *   delete:
 *     summary: Delete a financial record
 *     tags: [Financial Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Record deleted
 */
router.get("/:id", authenticateUser, asyncHandler(getRecordById));
router.put("/:id", authenticateUser, requireRole(["ADMIN"]), asyncHandler(updateRecord));
router.delete("/:id", authenticateUser, requireRole(["ADMIN"]), asyncHandler(deleteRecord));

export default router;
