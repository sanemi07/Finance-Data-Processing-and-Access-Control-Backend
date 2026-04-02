import { Prisma } from "@prisma/client";
import { prisma } from "../prisma/client";

export async function listFinancialRecords(params: {
  skip: number;
  take: number;
  type?: "INCOME" | "EXPENSE";
  category?: string;
}) {
  const where: Prisma.FinancialRecordWhereInput = {};

  if (params.type) {
    where.type = params.type;
  }

  if (params.category) {
    where.category = {
      contains: params.category,
      mode: "insensitive"
    };
  }

  const [total, data] = await Promise.all([
    prisma.financialRecord.count({ where }),
    prisma.financialRecord.findMany({
      where,
      skip: params.skip,
      take: params.take,
      orderBy: { date: "desc" },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    })
  ]);

  return {
    total,
    data: data.map((item) => ({
      ...item,
      amount: Number(item.amount)
    }))
  };
}
