import { Request, Response } from "express";
import { prisma } from "../prisma/client";
import { AppError } from "../middleware/errorHandler";
import { listFinancialRecords } from "../services/financialRecordService";
import { toPagination } from "../utils/http";
import { createRecordSchema, updateRecordSchema } from "../validation/recordValidation";

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export async function createRecord(req: Request, res: Response) {
  const payload = createRecordSchema.parse(req.body);

  const record = await prisma.financialRecord.create({
    data: {
      amount: payload.amount,
      type: payload.type,
      category: payload.category,
      date: new Date(payload.date),
      notes: payload.notes,
      createdBy: req.user!.id
    }
  });

  return res.status(201).json({
    ...record,
    amount: Number(record.amount)
  });
}

export async function getRecords(req: Request, res: Response) {
  const { currentPage, pageSize, skip } = toPagination(
    firstValue(req.query.page as string | string[] | undefined),
    firstValue(req.query.limit as string | string[] | undefined)
  );

  const result = await listFinancialRecords({
    skip,
    take: pageSize,
    type: firstValue(req.query.type as string | string[] | undefined) as
      | "INCOME"
      | "EXPENSE"
      | undefined,
    category: firstValue(req.query.category as string | string[] | undefined)
  });

  return res.status(200).json({
    total: result.total,
    page: currentPage,
    pageSize,
    data: result.data
  });
}

export async function getRecordById(req: Request, res: Response) {
  const id = firstValue(req.params.id);

  const record = await prisma.financialRecord.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true
        }
      }
    }
  });

  if (!record) {
    throw new AppError("Record not found", 404);
  }

  return res.status(200).json({
    ...record,
    amount: Number(record.amount)
  });
}

export async function updateRecord(req: Request, res: Response) {
  const payload = updateRecordSchema.parse(req.body);
  const id = firstValue(req.params.id);

  const existingRecord = await prisma.financialRecord.findUnique({
    where: { id }
  });

  if (!existingRecord) {
    throw new AppError("Record not found", 404);
  }

  const record = await prisma.financialRecord.update({
    where: { id },
    data: {
      amount: payload.amount,
      type: payload.type,
      category: payload.category,
      date: payload.date ? new Date(payload.date) : undefined,
      notes: payload.notes
    }
  });

  return res.status(200).json({
    ...record,
    amount: Number(record.amount)
  });
}

export async function deleteRecord(req: Request, res: Response) {
  const id = firstValue(req.params.id);

  const existingRecord = await prisma.financialRecord.findUnique({
    where: { id }
  });

  if (!existingRecord) {
    throw new AppError("Record not found", 404);
  }

  await prisma.financialRecord.delete({
    where: { id }
  });

  return res.status(200).json({ message: "Record deleted" });
}
