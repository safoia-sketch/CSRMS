import pool from '../config/db.js';

export const getTotalSales = async () => {
  const result = await pool.query(`
    SELECT COALESCE(SUM(total_amount), 0) AS total_sales
    FROM sales
  `);

  return result.rows[0].total_sales;
};

export const getInventoryValue = async () => {
  const result = await pool.query(`
    SELECT COALESCE(SUM(quantity_available * cost_price), 0) AS inventory_value
    FROM products
  `);

  return result.rows[0].inventory_value;
};

export const getProcurementTotal = async () => {
  const result = await pool.query(`
    SELECT COALESCE(SUM(quantity_received * cost_price), 0) AS procurement_total
    FROM procurements
  `);

  return result.rows[0].procurement_total;
};