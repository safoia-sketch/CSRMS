import {
  getAllInventory,
  getLowStockProducts,
  updateStockQuantity
} from '../models/inventoryModel.js';

export const showInventoryPage = async (req, res) => {
  try {
    const inventory = await getAllInventory();
    const lowStockProducts = await getLowStockProducts();

    res.render('inventory', {
    inventory,
    lowStockProducts,
    products: inventory,
    history: []
});
  } catch (error) {
    console.log(error);
    res.send('Error loading inventory page');
  }
};

export const editStock = async (req, res) => {
  try {
    const { product_id, current_quantity, adjustment_quantity } = req.body;

    const newQuantity =
      Number(current_quantity) + Number(adjustment_quantity);

    await updateStockQuantity(product_id, newQuantity);

    res.redirect('/inventory');
  } catch (error) {
    console.log(error);
    res.send('Error updating stock quantity');
  }
};