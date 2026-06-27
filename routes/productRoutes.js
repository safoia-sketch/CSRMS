import express from "express";

import {
    showProducts,
    createProduct,
    showEditProduct,
    updateProduct,
    deleteProduct
} from "../controllers/productController.js";

import { isAuthenticated, allowRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
    "/",
    isAuthenticated,
    allowRoles("manager"),
    showProducts
);

router.post(
    "/create",
    isAuthenticated,
    allowRoles("manager"),
    createProduct
);

router.get(
    "/edit/:id",
    isAuthenticated,
    allowRoles("manager"),
    showEditProduct
);

router.post(
    "/update/:id",
    isAuthenticated,
    allowRoles("manager"),
    updateProduct
);

router.post(
    "/delete/:id",
    isAuthenticated,
    allowRoles("manager"),
    deleteProduct
);

export default router;