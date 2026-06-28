import {
    getCashiers,
    getCashierDailySales,
    createCashierBalance,
    getAllBalances
} from "../models/cashierBalancingModel.js";

export const showCashierBalancingPage = async (req, res) => {
    try {
        const cashiers = await getCashiers();
        const balances = await getAllBalances();

        res.render("cashierBalancing", {
            cashiers,
            balances,
            selectedCashier: null,
            selectedDate: null,
            totalSales: null
        });

    } catch (error) {
        console.error("Cashier balancing page error:", error);
        res.status(500).send("Server Error");
    }
};

export const checkCashierSales = async (req, res) => {
    try {
        const { cashier_id, balance_date } = req.body;

        const cashiers = await getCashiers();
        const balances = await getAllBalances();
        const sales = await getCashierDailySales(cashier_id, balance_date);

        res.render("cashierBalancing", {
            cashiers,
            balances,
            selectedCashier: cashier_id,
            selectedDate: balance_date,
            totalSales: sales.total_sales
        });

    } catch (error) {
        console.error("Check cashier sales error:", error);
        res.status(500).send("Server Error");
    }
};

export const approveCashierBalance = async (req, res) => {
    try {
        const {
            cashier_id,
            balance_date,
            total_sales,
            cash_received
        } = req.body;

        const approved_by = req.session.user.id;

        await createCashierBalance({
            cashier_id,
            balance_date,
            total_sales,
            cash_received,
            approved_by
        });

        res.redirect("/cashier-balancing");

    } catch (error) {
        console.error("Approve cashier balance error:", error);
        res.status(500).send("Server Error");
    }
};