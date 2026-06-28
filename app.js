// importing packages
import bcrypt from "bcrypt";
//for setting up the server
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
//connecting the datebase
import pool from './config/db.js';
//////////////////////////////////////
// importing routes
import categoryRoutes from './routes/categoryRoutes.js';
import productRoutes from './routes/productRoutes.js';
import procurementRoutes from './routes/procurementRoutes.js';
import inventoryRoutes from './routes/inventoryRoutes.js';
import directorDashboardRoutes from './routes/directorDashboardRoutes.js';
import managerDashboardRoutes from './routes/managerDashboardRoutes.js';
import salesDashboardRoutes from './routes/salesDashboardRoutes.js';
import session from "express-session";
import authRoutes from "./routes/authRoutes.js";
import salesRoutes from "./routes/salesRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import managerReportRoutes from "./routes/managerReportRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import cashierBalancingRoutes from "./routes/cashierBalancingRoutes.js";
/////////////////////////////////
// setting up the server
const app = express();
const port = 3000;

// setting up for __dirname to work with ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//setting for staric files
app.use(express.static(path.join(__dirname, 'public')));

//EJS setup
// EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// app.get("/", (req, res) => {
//     res.redirect("../login");
// });




/////////////////////////////////////////////
// database connetion test
pool.connect()
    .then(() => {
        console.log('Database connected successfully');
    })
    .catch((error) => {
        console.log(error);
    });
////////////////////////////////////////
//middleware for routes
app.use(session({
    secret: "csrms_secret_key",
    resave: false,
    saveUninitialized: false
}));
app.use(authRoutes);
app.get("/", (req, res) => {
    res.redirect("/login");
});

app.use("/", salesRoutes);
app.use('/categories', categoryRoutes);
app.use('/products', productRoutes);
app.use('/procurements', procurementRoutes);
app.use('/inventory', inventoryRoutes);
app.use('/director-dashboard', directorDashboardRoutes);
app.use('/manager-dashboard', managerDashboardRoutes);
app.use('/sales-dashboard', salesDashboardRoutes);
app.use(reportRoutes);
app.use(userRoutes);
app.use(managerReportRoutes);
app.use(cashierBalancingRoutes);
/////////////////////////////////////////

// app.get('/fix-products-table', async (req, res) => {
//     try {
//         await pool.query(`
//             ALTER TABLE products
//             ADD COLUMN quantity_available INTEGER DEFAULT 0
//         `);

//         res.send('quantity_available column added successfully');
//     } catch (error) {
//         res.send('Error: ' + error.message);
//     }
// });

// app.get("/hash-passwords", async (req, res) => {
//     try {
//         const password = "123456";
//         const hashedPassword = await bcrypt.hash(password, 10);

//         await pool.query(
//             "UPDATE users SET password = $1",
//             [hashedPassword]
//         );

//         res.send("All user passwords updated to hashed password: 123456");
//     } catch (error) {
//         res.send("Error: " + error.message);
//     }
// });



app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
