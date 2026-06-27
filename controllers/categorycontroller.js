import {
    getAllCategories,
    addCategory,
    getCategoryById,
    updateCategoryById,
    deleteCategoryById
} from '../models/categoryModel.js';

// Show categories page
async function showCategories(req, res) {
    try {
        const categories = await getAllCategories();

        res.render('category', {
        categories: categories,
        editCategory: null
        });

    } catch (error) {
        console.log('Error showing categories:', error);
        res.send('Error loading categories');
    }
}

// Create category
async function createCategory(req, res) {
    try {
        const { category_name, description, status } = req.body;

        await addCategory(category_name, description, status);

        res.redirect('/categories');

    } catch (error) {
        console.log('Error creating category:', error);
        res.send('Error creating category');
    }
}

// Show edit form
async function showEditCategory(req, res) {
    try {
        const category_id = req.params.id;

        const categories = await getAllCategories();
        const editCategory = await getCategoryById(category_id);

        res.render('category', {
            categories,
            editCategory
        });

    } catch (error) {
        console.log('Error loading edit category:', error);
        res.send('Error loading edit category');
    }
}

// Update category
async function updateCategory(req, res) {
    try {
        const category_id = req.params.id;
        const { category_name, description, status } = req.body;

        await updateCategoryById(
            category_id,
            category_name,
            description,
            status
        );

        res.redirect('/categories');

    } catch (error) {
        console.log('Error updating category:', error);
        res.send('Error updating category');
    }
}

// Delete category
async function deleteCategory(req, res) {
    try {
        const category_id = req.params.id;

        await deleteCategoryById(category_id);

        res.redirect('/categories');

    } catch (error) {
        console.log('Error deleting category:', error);
        res.send('Error deleting category');
    }
}

export {
    showCategories,
    createCategory,
    showEditCategory,
    updateCategory,
    deleteCategory
};