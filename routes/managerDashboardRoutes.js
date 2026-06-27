import express from 'express';

import {
  showManagerDashboard
} from '../controllers/managerDashboardController.js';
import { isAuthenticated, allowRoles } from "../middleware/authMiddleware.js";
const router = express.Router();

// router.get('/', showManagerDashboard);
router.get(
    "/",
    isAuthenticated,
    allowRoles("manager"),
    showManagerDashboard
);
export default router;