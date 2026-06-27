import bcrypt from "bcrypt";
import { findUserByUsername } from "../models/authModel.js";

export const showLoginPage = (req, res) => {
    res.render("login", { error: null });
};

export const loginUser = async (req, res) => {
    const { username, password } = req.body;

    const user = await findUserByUsername(username);

    if (!user) {
        return res.render("login", {
            error: "Invalid username or password"
        });
    }

    // For now, if passwords are still plain text:
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
        return res.render("login", {
            error: "Invalid username or password"
        });
    }

    req.session.user = {
        id: user.user_id,
        username: user.username,
        role: user.role
    };

    if (user.role === "director") {
    return res.redirect("/director-dashboard");
}

if (user.role === "manager") {
    return res.redirect("/manager-dashboard");
}

if (user.role === "sales_agent") {
    return res.redirect("/sales-dashboard");
}
    res.render("login", { error: "Unknown role" });
};

export const logoutUser = (req, res) => {
    req.session.destroy(() => {
        res.redirect("/");
    });
};