import pool from '../config/db.js';

export const getTodaySales = async () => {
  const result = await pool.query(`
    SELECT COALESCE(SUM(total_amount), 0) AS today_sales
    FROM sales
    WHERE DATE(sale_date) = CURRENT_DATE
  `);

  return result.rows[0].today_sales;
};

export const getInventorySummary = async () => {
  const result = await pool.query(`
    SELECT 
      COUNT(*) AS total_products,
      COALESCE(SUM(quantity_available), 0) AS total_stock
    FROM products
  `);

  return result.rows[0];
};

export const getLowStockProducts = async () => {
  const result = await pool.query(`
    SELECT 
      product_name,
      quantity_available,
      reorder_level
    FROM products
    WHERE quantity_available <= reorder_level
    ORDER BY quantity_available ASC
  `);

  return result.rows;
};

export const getCashierSalesSummary = async () => {
  const result = await pool.query(`
    SELECT
      COUNT(sale_id) AS total_transactions,
      COALESCE(SUM(total_amount), 0) AS total_sales
    FROM sales
    WHERE DATE(sale_date) = CURRENT_DATE
  `);

  return result.rows;
};