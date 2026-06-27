import express from "express";

import {
    showUsersPage,
    addUser,
    resetUserPassword
} from "../controllers/userController.js";

import {
    isAuthenticated,
    allowRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Show User Management Page
router.get(
    "/director/users",
    isAuthenticated,
    allowRoles("director"),
    showUsersPage
);

// Create User
router.post(
    "/director/users/create",
    isAuthenticated,
    allowRoles("director"),
    addUser
);

// Reset Password
router.post(
    "/director/users/reset-password/:user_id",
    isAuthenticated,
    allowRoles("director"),
    resetUserPassword
);

export default router;