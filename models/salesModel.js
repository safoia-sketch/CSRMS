import pool from "../config/db.js";

async function getAvailableProducts() {
    const result = await pool.query(`
        SELECT 
            product_id,
            product_name,
            selling_price,
            COALESCE(quantity_available, 0) AS quantity_available,
            status
        FROM products
        WHERE status = 'Active'
        ORDER BY product_name ASC
    `);

    return result.rows;
}

async function getProductById(product_id) {
    const result = await pool.query(
        `SELECT 
            product_id,
            product_name,
            selling_price,
            COALESCE(quantity_available, 0) AS quantity_available
         FROM products
         WHERE product_id = $1`,
        [product_id]
    );

    return result.rows[0];
}

async function createSale(
    product_id,
    quantity_sold,
    unit_price,
    amount_paid,
    sales_agent_id
) {
    await pool.query(
        `INSERT INTO sales
        (
            product_id,
            quantity_sold,
            unit_price,
            amount_paid,
            sales_agent_id
        )
        VALUES ($1, $2, $3, $4, $5)`,
        [
            product_id,
            quantity_sold,
            unit_price,
            amount_paid,
            sales_agent_id
        ]
    );
}

async function reduceProductStock(product_id, quantity_sold) {
    await pool.query(
        `UPDATE products
         SET quantity_available = COALESCE(quantity_available, 0) - $1
         WHERE product_id = $2`,
        [quantity_sold, product_id]
    );
}

export {
    getAvailableProducts,
    getProductById,
    createSale,
    reduceProductStock
};
// import pool from "../config/db.js";

// async function getAvailableProducts() {
//     const result = await pool.query(`
//         SELECT 
//             product_id,
//             product_name,
//             selling_price,
//             quantity_available,
//             status
//         FROM products
//         ORDER BY product_name ASC
//     `);

//     return result.rows;
// }

// async function getProductById(product_id) {
//     const result = await pool.query(
//         `SELECT 
//             product_id,
//             product_name,
//             selling_price,
//             quantity_available
//          FROM products
//          WHERE product_id = $1`,
//         [product_id]
//     );

//     return result.rows[0];
// }

// async function createSale(
//     product_id,
//     quantity_sold,
//     selling_price,
//     total_amount,
//     cashier_id
// ) {
//     await pool.query(
//         `INSERT INTO sales
//         (
//             product_id,
//             quantity_sold,
//             selling_price,
//             total_amount,
//             cashier_id
//         )
//         VALUES ($1, $2, $3, $4, $5)`,
//         [
//             product_id,
//             quantity_sold,
//             selling_price,
//             total_amount,
//             cashier_id
//         ]
//     );
// }

// async function reduceProductStock(product_id, quantity_sold) {
//     await pool.query(
//         `UPDATE products
//          SET quantity_available = quantity_available - $1
//          WHERE product_id = $2`,
//         [quantity_sold, product_id]
//     );
// }

// export {
//     getAvailableProducts,
//     getProductById,
//     createSale,
//     reduceProductStock
// };