import pool from "../config/db.js";

export const getDailySalesReport = async () => {
    const result = await pool.query(`
        SELECT 
            products.product_name,
            SUM(sales.quantity_sold) AS quantity_sold,
            SUM(sales.total_amount) AS revenue_generated
        FROM sales
        JOIN products ON sales.product_id = products.product_id
        WHERE DATE(sales.sale_date) = CURRENT_DATE
        GROUP BY products.product_name
        ORDER BY revenue_generated DESC
    `);

    return result.rows;
};

export const getInventoryReport = async () => {
    const result = await pool.query(`
        SELECT 
            product_name,
            quantity_available,
            reorder_level
        FROM products
        ORDER BY product_name ASC
    `);

    return result.rows;
};

export const getProcurementReport = async () => {
    const result = await pool.query(`
        SELECT 
            products.product_name,
            procurements.supplier_name,
            procurements.quantity_received,
            procurements.cost_price,
            procurements.date_received
        FROM procurements
        JOIN products ON procurements.product_id = products.product_id
        ORDER BY procurements.date_received DESC
    `);

    return result.rows;
};

export const getCashierBalancingReport = async () => {
    const result = await pool.query(`
        SELECT 
            'Cashier' AS cashier_name,
            COALESCE(SUM(total_amount), 0) AS cashier_sales,
            COALESCE(SUM(total_amount), 0) AS collected_cash,
            0 AS variance
        FROM sales
        WHERE DATE(sale_date) = CURRENT_DATE
    `);

    return result.rows;
};

export const getManagerReportSummary = async () => {
    const totalSalesToday = await pool.query(`
        SELECT COALESCE(SUM(total_amount), 0) AS total
        FROM sales
        WHERE DATE(sale_date) = CURRENT_DATE
    `);

    const lowStockCount = await pool.query(`
        SELECT COUNT(*) AS total
        FROM products
        WHERE quantity_available <= reorder_level
        AND quantity_available > 0
    `);

    const outOfStockCount = await pool.query(`
        SELECT COUNT(*) AS total
        FROM products
        WHERE quantity_available = 0
    `);

    const totalProcurementValue = await pool.query(`
        SELECT COALESCE(SUM(quantity_received * cost_price), 0) AS total
        FROM procurements
        WHERE DATE(date_received) = CURRENT_DATE
    `);

    return {
        totalSalesToday: totalSalesToday.rows[0].total,
        lowStockCount: lowStockCount.rows[0].total,
        outOfStockCount: outOfStockCount.rows[0].total,
        totalProcurementValue: totalProcurementValue.rows[0].total
    };
};