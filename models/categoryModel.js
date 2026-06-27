import pool from '../config/db.js';

// View all categories
async function getAllCategories() {
    const result = await pool.query(
        'SELECT * FROM categories ORDER BY category_id ASC'
    );

    return result.rows;
}

// Create category
async function addCategory(category_name, description, status) {
    await pool.query(
        `INSERT INTO categories (category_name, description, status)
         VALUES ($1, $2, $3)`,
        [category_name, description, status]
    );
}

// Get one category for editing
async function getCategoryById(category_id) {
    const result = await pool.query(
        `SELECT * FROM categories
         WHERE category_id = $1`,
        [category_id]
    );

    return result.rows[0];
}

// Update category
async function updateCategoryById(category_id, category_name, description, status) {
    await pool.query(
        `UPDATE categories
         SET category_name = $1,
             description = $2,
             status = $3
         WHERE category_id = $4`,
        [category_name, description, status, category_id]
    );
}

// Delete category
async function deleteCategoryById(category_id) {
    await pool.query(
        `DELETE FROM categories
         WHERE category_id = $1`,
        [category_id]
    );
}

export {
    getAllCategories,
    addCategory,
    getCategoryById,
    updateCategoryById,
    deleteCategoryById
};