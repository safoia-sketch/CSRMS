import pool from "../config/db.js";

export const getCashiers = async () => {
    const result = await pool.query(`
        SELECT user_id, full_name
        FROM users
        WHERE role = 'Sales Agent'
        ORDER BY full_name ASC
    `);

    return result.rows;
};

export const getCashierDailySales = async (cashier_id, balance_date) => {
    const result = await pool.query(`
        SELECT COALESCE(SUM(total_amount), 0) AS total_sales
        FROM sales
        WHERE cashier_id = $1
        AND DATE(sale_date) = $2
    `, [cashier_id, balance_date]);

    return result.rows[0];
};

export const createCashierBalance = async ({
    cashier_id,
    total_sales,
    cash_collected,
    variance,
    approved_by
}) => {
    await pool.query(`
        INSERT INTO cashier_balancing
        (cashier_id, total_sales, cash_collected, variance, status, approved_by, balance_date)
        VALUES ($1, $2, $3, $4, 'Approved', $5, CURRENT_TIMESTAMP)
    `, [
        cashier_id,
        total_sales,
        cash_collected,
        variance,
        approved_by
    ]);
};

export const getAllBalances = async () => {
    const result = await pool.query(`
        SELECT 
            cb.cashier_id,
            u.full_name AS cashier_name,
            cb.total_sales,
            cb.cash_collected,
            cb.variance,
            cb.status,
            cb.balance_date
        FROM cashier_balancing cb
        JOIN users u ON cb.cashier_id = u.user_id
        ORDER BY cb.balance_date DESC
    `);

    return result.rows;
};