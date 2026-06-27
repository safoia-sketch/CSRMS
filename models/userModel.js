import pool from "../config/db.js";

// Get all users
export const getAllUsers = async () => {
    const result = await pool.query(`
        SELECT
            user_id,
            full_name,
            username,
            role,
            status,
            created_at
        FROM users
        ORDER BY user_id DESC
    `);

    return result.rows;
};

// Create a new user
export const createUser = async (
    full_name,
    username,
    password,
    role,
    status
) => {

    await pool.query(
        `INSERT INTO users
        (full_name, username, password, role, status)
        VALUES ($1,$2,$3,$4,$5)`,

        [
            full_name,
            username,
            password,
            role,
            status
        ]
    );

};

// Reset password
export const resetPassword = async (
    user_id,
    password
) => {

    await pool.query(
        `UPDATE users
        SET password = $1
        WHERE user_id = $2`,

        [
            password,
            user_id
        ]
    );

};