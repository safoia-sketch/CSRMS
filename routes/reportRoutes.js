import express from "express";
import {
    showReportsPage,
    downloadReportPDF
} from "../controllers/reportController.js";
import { isAuthenticated, allowRoles } from "../middleware/authMiddleware.js";
const router = express.Router();

// router.get("/reports", showReportsPage);

router.post("/reports/pdf",isAuthenticated,
    allowRoles("Manager"), downloadReportPDF);

router.get(
    "/reports",
    isAuthenticated,
    allowRoles("director"),
    showReportsPage
);

export default router;