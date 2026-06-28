import express from "express";
import {
    showSalesPage,
    processSale
} from "../controllers/salesController.js";
import { isAuthenticated, allowRoles } from "../middleware/authMiddleware.js";
const router = express.Router();

// router.get("/sales", showSalesPage);

// router.post("/sales/process", processSale);

router.get(
    "/sales",
    isAuthenticated,
    allowRoles("sales_agent"),
    showSalesPage
);

router.post(
    "/sales/process",
    isAuthenticated,
    allowRoles("sales_agent"),
    processSale
);

export default router;