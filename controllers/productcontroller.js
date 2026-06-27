
import{
    getAllProducts,
    addProduct,
    getProductById,
    updateProductById,
    deleteProductById
} from '../models/productModel.js';

import { getAllCategories } from '../models/categoryModel.js';

async function showProducts(req, res) {
    try {
        const products = await getAllProducts();
        const categories = await getAllCategories();

        res.render('products', {
            products,
            categories,
            editProduct: null
        });

    } catch (error) {
        console.log('Error showing products:', error);
        res.send('Error loading products');
    }
}


async function createProduct(req, res) {
    try {
        const {
            category_id,
            product_name,
            description,
            cost_price,
            selling_price,
            quantity_available,
            reorder_level,
            status
        } = req.body;

        await addProduct(
            category_id,
            product_name,
            description,
            cost_price,
            selling_price,
            quantity_available,
            reorder_level,
            status
        );

        res.redirect('/products');

    } catch (error) {
        console.log('Error creating product:', error);
        res.send('Error creating product');
    }
}

async function showEditProduct(req, res) {
    try {
        const product_id = req.params.id;

        const products = await getAllProducts();
        const categories = await getAllCategories();
        const editProduct = await getProductById(product_id);

        res.render('products', {
            products,
            categories,
            editProduct
        });

    } catch (error) {
        console.log('Error loading edit product:', error);
        res.send('Error loading edit product');
    }
}


async function updateProduct(req, res) {
    try {
        const product_id = req.params.id;

        const {
            category_id,
            product_name,
            description,
            cost_price,
            selling_price,
            quantity_available,
            reorder_level,
            status
        } = req.body;

        await updateProductById(
            product_id,
            category_id,
            product_name,
            description,
            cost_price,
            selling_price,
            quantity_available,
            reorder_level,
            status
        );

        res.redirect('/products');

    } catch (error) {
        console.log('Error updating product:', error);
        res.send('Error updating product');
    }
}

async function deleteProduct(req, res) {
    try {
        const product_id = req.params.id;

        await deleteProductById(product_id);

        res.redirect('/products');

    } catch (error) {
        console.log('Error deleting product:', error);
        res.send('Error deleting product');
    }
}

export {
    showProducts,
    createProduct,
    showEditProduct,
    updateProduct,
    deleteProduct
};

