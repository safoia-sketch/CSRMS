import PDFDocument from "pdfkit";

import {
    getDailySalesReport,
    getInventoryReport,
    getProcurementReport,
    getCashierBalancingReport,
    getManagerReportSummary
} from "../models/managerReportModel.js";

export const showManagerReports = async (req, res) => {
    try {
        const dailySales = await getDailySalesReport();
        const inventoryReport = await getInventoryReport();
        const procurementReport = await getProcurementReport();
        const cashierReport = await getCashierBalancingReport();
        const summary = await getManagerReportSummary();

        res.render("managerReports", {
            totalSalesToday: summary.totalSalesToday,

            lowStockCount: summary.lowStockCount,

            outOfStockCount: summary.outOfStockCount,
            
            totalProcurementValue: summary.totalProcurementValue,
            dailySales,
            inventoryReport,
            procurementReport,
            cashierReport
        });

    } catch (error) {
        console.error("Manager report page error:", error);
        res.status(500).send("Error loading manager reports page");
    }
};

export const downloadManagerReportPDF = async (req, res) => {
    try {
        const dailySales = await getDailySalesReport();
        const inventoryReport = await getInventoryReport();
        const procurementReport = await getProcurementReport();
        const cashierReport = await getCashierBalancingReport();
        const summary = await getManagerReportSummary();

        const doc = new PDFDocument({ margin: 40 });

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            "attachment; filename=manager-report.pdf"
        );

        doc.pipe(res);

        doc.fontSize(20).text("Manager Reports", { align: "center" });
        doc.moveDown();
        doc.fontSize(12).text("Crowd Store Retail Management System", { align: "center" });
        doc.moveDown(2);

        doc.fontSize(14).text("Summary");
        doc.moveDown();

        doc.fontSize(11).text(`Total Sales Today: UGX ${summary.totalSalesToday}`);
        doc.text(`Low Stock Products: ${summary.lowStockCount}`);
        doc.text(`Out of Stock Products: ${summary.outOfStockCount}`);
        doc.text(`Total Procurement Today: UGX ${summary.totalProcurementValue}`);

        doc.moveDown(2);

        doc.fontSize(14).text("Daily Sales Report");
        doc.moveDown();

        if (dailySales.length > 0) {
            dailySales.forEach(item => {
                doc.fontSize(10).text(
                    `${item.product_name} | Qty: ${item.quantity_sold} | Revenue: UGX ${item.revenue_generated}`
                );
            });
        } else {
            doc.fontSize(10).text("No sales found for today.");
        }

        doc.moveDown(2);

        doc.fontSize(14).text("Inventory Report");
        doc.moveDown();

        if (inventoryReport.length > 0) {
            inventoryReport.forEach(item => {
                let status = "In Stock";

                if (item.quantity_available == 0) {
                    status = "Out of Stock";
                } else if (item.quantity_available <= item.reorder_level) {
                    status = "Low Stock";
                }

                doc.fontSize(10).text(
                    `${item.product_name} | Stock: ${item.quantity_available} | Reorder Level: ${item.reorder_level} | Status: ${status}`
                );
            });
        } else {
            doc.fontSize(10).text("No inventory data available.");
        }

        doc.moveDown(2);

        doc.fontSize(14).text("Procurement Report");
        doc.moveDown();

        if (procurementReport.length > 0) {
            procurementReport.forEach(item => {
                doc.fontSize(10).text(
                    `${item.product_name} | Supplier: ${item.supplier_name} | Qty: ${item.quantity_received} | Cost: UGX ${item.cost_price}`
                );
            });
        } else {
            doc.fontSize(10).text("No procurement data available.");
        }

        doc.moveDown(2);

        doc.fontSize(14).text("Cashier Balancing Report");
        doc.moveDown();

        if (cashierReport.length > 0) {
            cashierReport.forEach(item => {
                doc.fontSize(10).text(
                    `${item.cashier_name} | Sales: UGX ${item.cashier_sales} | Collected Cash: UGX ${item.collected_cash} | Variance: UGX ${item.variance}`
                );
            });
        } else {
            doc.fontSize(10).text("No cashier balancing data available.");
        }

        doc.moveDown(2);
        doc.fontSize(9).text(`Generated on: ${new Date().toLocaleString()}`);

        doc.end();

    } catch (error) {
        console.error("Manager PDF report error:", error);
        res.status(500).send("Error generating manager PDF report");
    }
};