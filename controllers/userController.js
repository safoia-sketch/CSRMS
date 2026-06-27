import bcrypt from "bcrypt";

import {
    getAllUsers,
    createUser,
    resetPassword
} from "../models/userModel.js";


// Show User Management Page
export const showUsersPage = async (req, res) => {

    try {

        const users = await getAllUsers();

        res.render("directorUsers", {
            users
        });

    } catch (error) {

        console.log(error);

        res.send("Error loading users.");

    }

};


// Create User
export const addUser = async (req, res) => {

    try {

        const {
            full_name,
            username,
            password,
            role,
            status
        } = req.body;

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        await createUser(
            full_name,
            username,
            hashedPassword,
            role,
            status
        );

        res.redirect("/director/users");

    } catch (error) {

        console.log(error);

        res.send("Error creating user.");

    }

};


// Reset Password
export const resetUserPassword = async (req, res) => {

    try {

        const { user_id } = req.params;

        const { new_password } = req.body;

        const hashedPassword = await bcrypt.hash(new_password, 10);

        await resetPassword(
            user_id,
            hashedPassword
        );

        res.redirect("/director/users");

    } catch (error) {

        console.log(error);

        res.send("Error resetting password.");

    }

};
