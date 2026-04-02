import { Router } from "express";
import authRoutes from "./authRoutes";
import financialRecordRoutes from "./financialRecordRoutes";
import dashboardRoutes from "./dashboardRoutes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/records", financialRecordRoutes);
router.use("/dashboard", dashboardRoutes);

export default router;
