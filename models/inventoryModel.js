import pool from '../config/db.js';

export const getAllInventory = async () => {
  const result = await pool.query(`
    SELECT 
      products.product_id,
      products.product_name,
      categories.category_name,
      products.quantity_available,
      products.reorder_level,
      products.status
    FROM products
    JOIN categories ON products.category_id = categories.category_id
    ORDER BY products.product_id DESC
  `);

  return result.rows;
};

export const getLowStockProducts = async () => {
  const result = await pool.query(`
    SELECT 
      product_id,
      product_name,
      quantity_available,
      reorder_level
    FROM products
    WHERE quantity_available <= reorder_level
    ORDER BY quantity_available ASC
  `);

  return result.rows;
};

export const updateStockQuantity = async (product_id, quantity_available) => {
  await pool.query(
    `UPDATE products
     SET quantity_available = $1
     WHERE product_id = $2`,
    [quantity_available, product_id]
  );
};