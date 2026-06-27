import express from 'express';

import {
  showSalesDashboard
} from '../controllers/salesDashboardController.js';
import { isAuthenticated, allowRoles } from "../middleware/authMiddleware.js";
const router = express.Router();

// router.get('/', showSalesDashboard);
router.get(
    "/",
    isAuthenticated,
    allowRoles("sales_agent"),
    showSalesDashboard
);
export default router;