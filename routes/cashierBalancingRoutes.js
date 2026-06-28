import express from "express";

import {
    showCashierBalancingPage,
    checkCashierSales,
    approveCashierBalance
} from "../controllers/cashierBalancingController.js";

const router = express.Router();

router.get("/cashier-balancing", showCashierBalancingPage);
router.post("/cashier-balancing/check", checkCashierSales);
router.post("/cashier-balancing/approve", approveCashierBalance);

export default router;