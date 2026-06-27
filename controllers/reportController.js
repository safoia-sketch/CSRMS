import PDFDocument from "pdfkit";
import { getCompanyReport } from "../models/reportModel.js";

export const showReportsPage = async (req, res) => {
    try {
        const report = await getCompanyReport();

        res.render("reports", {
            role: req.session?.user?.role || "Director",
            totalSales: report.totalSales,
            inventoryValue: report.inventoryValue,
            procurementValue: report.procurementValue,
            topProduct: report.topProduct,
            topCategory: report.topCategory
        });

    } catch (error) {
        console.error("Report page error:", error);
        res.status(500).send("Error loading reports page");
    }
};

export const downloadReportPDF = async (req, res) => {
    try {
        const report = await getCompanyReport();

        const doc = new PDFDocument();

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            "attachment; filename=company-performance-report.pdf"
        );

        doc.pipe(res);

        doc.fontSize(20).text("Company Performance Report", {
            align: "center"
        });

        doc.moveDown();

        doc.fontSize(12).text("Crowd Store Retail Management System", {
            align: "center"
        });

        doc.moveDown(2);

        doc.fontSize(14).text(`Total Sales: UGX ${report.totalSales}`);
        doc.moveDown();

        doc.text(`Total Inventory Value: UGX ${report.inventoryValue}`);
        doc.moveDown();

        doc.text(`Total Procurement Value: UGX ${report.procurementValue}`);
        doc.moveDown();

        doc.text(`Top Selling Category: ${report.topCategory}`);
        doc.moveDown();

        doc.text(`Top Selling Product: ${report.topProduct}`);

        doc.moveDown(2);

        doc.fontSize(10).text(
            `Generated on: ${new Date().toLocaleString()}`
        );

        doc.end();

    } catch (error) {
        console.error("PDF report error:", error);
        res.status(500).send("Error generating PDF report");
    }
};