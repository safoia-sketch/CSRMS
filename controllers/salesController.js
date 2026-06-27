import {
    getAvailableProducts,
    createSale,
    reduceProductStock,
    getProductById
} from "../models/salesModel.js";

// Show sales page
export const showSalesPage = async (req, res) => {
    try {
        const products = await getAvailableProducts();

        console.log(products);

        res.render("sales", {
            products
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error loading sales page");
    }
};

// Process sale
export const processSale = async (req, res) => {
    try {
        const { cartData, amount_paid } = req.body;

        const cart = JSON.parse(cartData);

        if (!cart || cart.length === 0) {
            return res.send("Cart is empty");
        }

        const cashier_id = req.session.user.id;

        for (const item of cart) {
            const product = await getProductById(item.productId);

            if (!product) {
                return res.send("Product not found");
            }

            if (product.quantity_available < item.quantity) {
                return res.send(
                    `Not enough stock for ${product.product_name}`
                );
            }

            const total_amount = item.price * item.quantity;

            await createSale(
                item.productId,
                item.quantity,
                item.price,
                total_amount,
                cashier_id
            );

            await reduceProductStock(item.productId, item.quantity);
        }

        res.redirect("/sales");

    } catch (error) {
        console.error(error);
        res.status(500).send("Error processing sale");
    }
};