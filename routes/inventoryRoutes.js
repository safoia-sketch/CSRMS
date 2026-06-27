
import express from "express";

import {
    showInventoryPage,
    editStock
} from "../controllers/inventoryController.js";

import { isAuthenticated, allowRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
    "/",
    isAuthenticated,
    allowRoles("manager"),
    showInventoryPage
);

router.post(
    "/update-stock",
    isAuthenticated,
    allowRoles("manager"),
    editStock
);

export default router;


// import express from 'express';

// import {
//   showInventoryPage,
//   editStock
// } from '../controllers/inventoryController.js';
// import { isAuthenticated, allowRoles } from "../middleware/authMiddleware.js";
// const router = express.Router();

// // router.get('/', showInventoryPage);
// router.post('/update-stock', editStock);

// router.get(
//     "/",
//     isAuthenticated,
//     allowRoles("Manager"),
//     showInventoryPage
// );
// export default router;