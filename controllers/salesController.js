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

        const sales_agent_id = req.session.user.id;

        let receiptItems = [];
        let grandTotal = 0;

        for (const item of cart) {
            const product = await getProductById(item.productId);

            if (!product) {
                return res.send("Product not found");
            }

            if (product.quantity_available < item.quantity) {
                return res.send(`Not enough stock for ${product.product_name}`);
            }

            const unit_price = Number(product.selling_price);
            const quantity_sold = Number(item.quantity);
            const total_amount = unit_price * quantity_sold;

            grandTotal += total_amount;

            await createSale(
               item.productId,
               quantity_sold,
               unit_price,
               amount_paid,
               sales_agent_id
            );

            await reduceProductStock(item.productId, quantity_sold);

            receiptItems.push({
                product_name: product.product_name,
                quantity: quantity_sold,
                unit_price,
                total_amount
            });
        }

        const change = Number(amount_paid) - grandTotal;

        res.render("receipte", {
            receipt: {
                items: receiptItems,
                grandTotal,
                amount_paid,
                change,
                cashier: req.session.user.username,
                date: new Date()
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).send("Error processing sale");
    }
};
// import {
//     getAvailableProducts,
//     createSale,
//     reduceProductStock,
//     getProductById
// } from "../models/salesModel.js";

// // Show sales page
// export const showSalesPage = async (req, res) => {
//     try {
//         const products = await getAvailableProducts();

//         console.log(products);

//         res.render("sales", {
//             products
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Error loading sales page");
//     }
// };

// // Process sale
// export const processSale = async (req, res) => {
//     try {
//         const { cartData, amount_paid } = req.body;

//         const cart = JSON.parse(cartData);

//         if (!cart || cart.length === 0) {
//             return res.send("Cart is empty");
//         }

//         const cashier_id = req.session.user.id;

//         for (const item of cart) {
//             const product = await getProductById(item.productId);

//             if (!product) {
//                 return res.send("Product not found");
//             }

//             if (product.quantity_available < item.quantity) {
//                 return res.send(
//                     `Not enough stock for ${product.product_name}`
//                 );
//             }

//             const total_amount = item.price * item.quantity;

//             await createSale(
//                 item.productId,
//                 item.quantity,
//                 item.price,
//                 total_amount,
//                 cashier_id
//             );

//             await reduceProductStock(item.productId, item.quantity);
//         }

//         res.redirect("/sales");

//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Error processing sale");
//     }
// };