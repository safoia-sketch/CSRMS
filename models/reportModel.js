import pool from "../config/db.js";

export const getCompanyReport = async () => {
    const totalSalesResult = await pool.query(`
        SELECT COALESCE(SUM(total_amount), 0) AS total_sales
        FROM sales
    `);

    const inventoryValueResult = await pool.query(`
        SELECT COALESCE(SUM(quantity_available * cost_price), 0) AS inventory_value
        FROM products
    `);

    const procurementValueResult = await pool.query(`
        SELECT COALESCE(SUM(quantity_received * cost_price), 0) AS procurement_value
        FROM procurements
    `);

    const topProductResult = await pool.query(`
        SELECT 
            products.product_name,
            SUM(sales.quantity_sold) AS total_sold
        FROM sales
        JOIN products ON sales.product_id = products.product_id
        GROUP BY products.product_name
        ORDER BY total_sold DESC
        LIMIT 1
    `);

    const topCategoryResult = await pool.query(`
        SELECT 
            categories.category_name,
            SUM(sales.quantity_sold) AS total_sold
        FROM sales
        JOIN products ON sales.product_id = products.product_id
        JOIN categories ON products.category_id = categories.category_id
        GROUP BY categories.category_name
        ORDER BY total_sold DESC
        LIMIT 1
    `);

    return {
        totalSales: totalSalesResult.rows[0].total_sales,
        inventoryValue: inventoryValueResult.rows[0].inventory_value,
        procurementValue: procurementValueResult.rows[0].procurement_value,
        topProduct: topProductResult.rows[0]?.product_name || "No data available",
        topCategory: topCategoryResult.rows[0]?.category_name || "No data available"
    };
};