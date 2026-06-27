import express from "express";

import {
    showLoginPage,
    loginUser,
    logoutUser
} from "../controllers/authController.js";

const router = express.Router();

// Show login page
router.get("/", showLoginPage);

// Receive login form
router.post("/login", loginUser);

// Logout
router.get("/logout", logoutUser);

export default router;