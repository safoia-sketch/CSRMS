import pool from '../config/db.js';

export const getAllProducts = async () => {
  const result = await pool.query(
    'SELECT product_id, product_name FROM products ORDER BY product_name ASC'
  );

  return result.rows;
};

export const getAllProcurements = async () => {
  const result = await pool.query(`
    SELECT 
      procurements.procurement_id,
      products.product_name,
      procurements.supplier_name,
      procurements.quantity_received,
      procurements.cost_price,
      procurements.branch,
      procurements.date_received
    FROM procurements
    JOIN products ON procurements.product_id = products.product_id
    ORDER BY procurements.procurement_id DESC
  `);

  return result.rows;
};

export const createProcurement = async (data) => {
  const {
    product_id,
    supplier_name,
    quantity_received,
    cost_price,
    branch,
    date_received
  } = data;

  await pool.query('BEGIN');

  try {
    await pool.query(
      `INSERT INTO procurements 
      (product_id, supplier_name, quantity_received, cost_price, branch, date_received)
      VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        product_id,
        supplier_name,
        quantity_received,
        cost_price,
        branch,
        date_received
      ]
    );

    await pool.query(
      `UPDATE products 
       SET quantity_available = quantity_available + $1
       WHERE product_id = $2`,
      [quantity_received, product_id]
    );

    await pool.query('COMMIT');
  } catch (error) {
    await pool.query('ROLLBACK');
    throw error;
  }
};