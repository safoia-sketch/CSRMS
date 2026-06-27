import {
  getTodaySales,
  getInventorySummary,
  getLowStockProducts,
  getCashierSalesSummary
} from '../models/managerDashboardModel.js';

export const showManagerDashboard = async (req, res) => {
  try {
    const todaySales = await getTodaySales();
    const inventorySummary = await getInventorySummary();
    const lowStockProducts = await getLowStockProducts();
    const cashierSales = await getCashierSalesSummary();

    res.render('managerDashboard', {
      todaySales,
      inventorySummary,
      lowStockProducts,
      cashierSales
    });
  } catch (error) {
    console.log(error);
    res.send('Error loading manager dashboard');
  }
};