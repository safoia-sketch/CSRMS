import pool from "../config/db.js";

// function to get all products
async function getAllProducts() {
    const result = await pool.query(
        `SELECT products.*,
                categories.category_name
         FROM products
         JOIN categories
         ON products.category_id = categories.category_id
         ORDER BY product_id ASC`
    );

    return result.rows;
}

// function to create product
async function addProduct(
    category_id,
    product_name,
    description,
    cost_price,
    selling_price,
    quantity_available,
    reorder_level,
    status
) {
    await pool.query(
        `INSERT INTO products
        (
            category_id,
            product_name,
            description,
            cost_price,
            selling_price,
            quantity_available,
            reorder_level,
            status
        )
        VALUES
        (
            $1,$2,$3,$4,$5,$6,$7,$8
        )`,
        [
            category_id,
            product_name,
            description,
            cost_price,
            selling_price,
            quantity_available,
            reorder_level,
            status
        ]
    );
}

// function to get one product
async function getProductById(product_id) {
    const result = await pool.query(
        `SELECT * FROM products
         WHERE product_id = $1`,
        [product_id]
    );

    return result.rows[0];
}

// function to update product
async function updateProductById(
    product_id,
    category_id,
    product_name,
    description,
    cost_price,
    selling_price,
    quantity_available,
    reorder_level,
    status
) {
    await pool.query(
        `UPDATE products
         SET category_id = $1,
             product_name = $2,
             description = $3,
             cost_price = $4,
             selling_price = $5,
             quantity_available = $6,
             reorder_level = $7,
             status = $8
         WHERE product_id = $9`,
        [
            category_id,
            product_name,
            description,
            cost_price,
            selling_price,
            quantity_available,
            reorder_level,
            status,
            product_id
        ]
    );
}

// function to delete product
async function deleteProductById(product_id) {
    await pool.query(
        `DELETE FROM products
         WHERE product_id = $1`,
        [product_id]
    );
}

export {
    getAllProducts,
    addProduct,
    getProductById,
    updateProductById,
    deleteProductById
};