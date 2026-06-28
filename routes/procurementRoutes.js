import express from 'express';
import {
  showProcurementPage,
  addProcurement
} from '../controllers/procurementController.js';
import { isAuthenticated, allowRoles } from "../middleware/authMiddleware.js";
const router = express.Router();

// router.get('/', showProcurementPage);
// router.post('/create', addProcurement);

router.get(
    "/",
    isAuthenticated,
    allowRoles("manager"),
    showProcurementPage
);

router.post(
    "/create",
    isAuthenticated,
    allowRoles("manager"),
    addProcurement
);
export default router;