import {
    getAllProducts,
    getAllProcurements,
    createProcurement
}from '../models/procurementModel.js';
export const showProcurementPage = async (req, res) => {
  try {
    const products = await getAllProducts();
    const procurements = await getAllProcurements();

    const totalProcurements = procurements.length;

    const totalQuantity = procurements.reduce((sum, item) => {
      return sum + Number(item.quantity_received);
    }, 0);

    const totalCost = procurements.reduce((sum, item) => {
      return sum + Number(item.quantity_received) * Number(item.cost_price);
    }, 0);

    res.render('procurement', {
      products,
      procurements,
      totalProcurements,
      totalQuantity,
      totalCost
    });
  } catch (error) {
    console.log(error);
    res.send('Error loading procurement page');
  }
};

export const addProcurement = async (req, res) => {
  try {
    await createProcurement(req.body);
    res.redirect('/procurements');
  } catch (error) {
    console.log(error);
    res.send('Error creating procurement');
  }
};