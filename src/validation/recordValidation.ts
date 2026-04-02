import { RecordType } from "@prisma/client";
import { z } from "zod";

export const createRecordSchema = z.object({
  amount: z.coerce.number().positive("Amount must be greater than zero"),
  type: z.nativeEnum(RecordType),
  category: z.string().min(2, "Category is too short").max(100),
  date: z.string().datetime("Date must be a valid ISO string"),
  notes: z.string().max(500).optional().nullable()
});

export const updateRecordSchema = createRecordSchema.partial();
