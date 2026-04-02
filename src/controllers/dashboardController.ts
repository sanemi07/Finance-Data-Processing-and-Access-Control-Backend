import { Request, Response } from "express";
import { getDashboardSummary } from "../services/dashboardService";

export async function getSummary(req: Request, res: Response) {
  const recentLimit = Math.min(Number(req.query.recentLimit ?? 5) || 5, 20);
  const summary = await getDashboardSummary(recentLimit);

  return res.status(200).json(summary);
}
