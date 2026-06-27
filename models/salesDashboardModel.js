import pool from '../config/db.js';

export const getDailySales = async () => {
  const result = await pool.query(`
    SELECT COALESCE(SUM(total_amount), 0) AS daily_sales
    FROM sales
    WHERE DATE(sale_date) = CURRENT_DATE
  `);

  return result.rows[0].daily_sales;
};

export const getAvailableProductsCount = async () => {
  const result = await pool.query(`
    SELECT COUNT(*) AS available_products
    FROM products
    WHERE quantity_available > 0
  `);

  return result.rows[0].available_products;
};