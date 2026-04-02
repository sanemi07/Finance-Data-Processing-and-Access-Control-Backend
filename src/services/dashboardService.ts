import { RecordType } from "@prisma/client";
import { prisma } from "../prisma/client";

function toNumber(value: unknown) {
  if (value == null) {
    return 0;
  }

  return Number(value);
}

export async function getDashboardSummary(recentLimit: number) {
  const [incomeAggregate, expenseAggregate, categoryTotals, recentTransactions, monthlyTotals] =
    await Promise.all([
      prisma.financialRecord.aggregate({
        where: { type: RecordType.INCOME },
        _sum: { amount: true }
      }),
      prisma.financialRecord.aggregate({
        where: { type: RecordType.EXPENSE },
        _sum: { amount: true }
      }),
      prisma.financialRecord.groupBy({
        by: ["category", "type"],
        _sum: { amount: true },
        orderBy: { category: "asc" }
      }),
      prisma.financialRecord.findMany({
        take: recentLimit,
        orderBy: { date: "desc" }
      }),
      prisma.$queryRaw<
        Array<{ month: string; type: RecordType; total: unknown }>
      >`SELECT TO_CHAR(DATE_TRUNC('month', "date"), 'YYYY-MM') AS month, type, SUM(amount) AS total
         FROM "FinancialRecord"
         GROUP BY 1, 2
         ORDER BY 1 DESC, 2 ASC`
    ]);

  const totalIncome = toNumber(incomeAggregate._sum.amount);
  const totalExpenses = toNumber(expenseAggregate._sum.amount);

  return {
    totalIncome,
    totalExpenses,
    netBalance: totalIncome - totalExpenses,
    categoryTotals: categoryTotals.map((item) => ({
      category: item.category,
      type: item.type,
      total: toNumber(item._sum.amount)
    })),
    recentTransactions: recentTransactions.map((item) => ({
      ...item,
      amount: Number(item.amount)
    })),
    monthlyTotals: monthlyTotals.map((item) => ({
      month: item.month,
      type: item.type,
      total: toNumber(item.total)
    }))
  };
}
