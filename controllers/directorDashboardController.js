import {
  getTotalSales,
  getInventoryValue,
  getProcurementTotal
} from '../models/directorDashboardModel.js';

export const showDirectorDashboard = async (req, res) => {
  try {
    const totalSales = await getTotalSales();
    const inventoryValue = await getInventoryValue();
    const procurementTotal = await getProcurementTotal();

    res.render('directorDashboard', {
      totalSales,
      inventoryValue,
      procurementTotal
    });
  } catch (error) {
    console.log(error);
    res.send('Error loading director dashboard');
  }
};