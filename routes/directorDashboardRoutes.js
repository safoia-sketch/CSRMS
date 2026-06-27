import express from 'express';

import {
  showDirectorDashboard
} from '../controllers/directorDashboardController.js';
import { isAuthenticated, allowRoles } from "../middleware/authMiddleware.js";
const router = express.Router();

// router.get('/', showDirectorDashboard);
router.get(
    "/",
    isAuthenticated,
    allowRoles("director"),
    showDirectorDashboard
);
export default router;