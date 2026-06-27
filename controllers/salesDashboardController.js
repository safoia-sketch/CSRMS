import {
  getDailySales,
  getAvailableProductsCount
} from '../models/salesDashboardModel.js';

export const showSalesDashboard = async (req, res) => {
  try {
    const dailySales = await getDailySales();
    const availableProducts = await getAvailableProductsCount();

    res.render('salesDashboard', {
      dailySales,
      availableProducts
    });
  } catch (error) {
    console.log(error);
    res.send('Error loading sales dashboard');
  }
};