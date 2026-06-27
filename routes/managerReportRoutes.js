import express from "express";

import {
    showManagerReports,
    downloadManagerReportPDF
} from "../controllers/managerReportController.js";
import { isAuthenticated, allowRoles } from "../middleware/authMiddleware.js";
const router = express.Router();

// router.get("/manager-reports", showManagerReports);

router.post(
    "/manager-reports/pdf",
    isAuthenticated,
    allowRoles("manager"),
    downloadManagerReportPDF);

router.get(
    "/manager-reports",
    isAuthenticated,
    allowRoles("manager"),
    showManagerReports
);

export default router;