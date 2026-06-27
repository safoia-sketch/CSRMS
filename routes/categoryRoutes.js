import express from 'express';

import {
    showCategories,
    createCategory,
    showEditCategory,
    updateCategory,
    deleteCategory
} from '../controllers/categoryController.js';
import { isAuthenticated, allowRoles } from "../middleware/authMiddleware.js";
const router = express.Router();

// // // View categories
// // router.get('/', showCategories);

// // // Create category
// // router.post('/create', createCategory);

// // // Show edit form
// // router.get('/edit/:id', showEditCategory);

// // // Update category
// // router.post('/update/:id', updateCategory);

// // // Delete category
// // router.post('/delete/:id', deleteCategory);


// router.get(
//     "/",
//     isAuthenticated,
//     allowRoles("Manager"),
//     showCategories
// );

// router.post(
//     "/add",
//     isAuthenticated,
//     allowRoles("Manager"),
//     createCategory
// );

// router.post(
//     "/edit/:id",
//     isAuthenticated,
//     allowRoles("Manager"),
//     updateCategory
// );

// router.post(
//     "/delete/:id",
//     isAuthenticated,
//     allowRoles("Manager"),
//     deleteCategory
// );
// export default router;
router.get(
    "/",
    isAuthenticated,
    allowRoles("manager"),
    showCategories
);

router.post(
    "/create",
    isAuthenticated,
    allowRoles("manager"),
    createCategory
);

router.get(
    "/edit/:id",
    isAuthenticated,
    allowRoles("manager"),
    showEditCategory
);

router.post(
    "/update/:id",
    isAuthenticated,
    allowRoles("manager"),
    updateCategory
);

router.post(
    "/delete/:id",
    isAuthenticated,
    allowRoles("manager"),
    deleteCategory
);

export default router;