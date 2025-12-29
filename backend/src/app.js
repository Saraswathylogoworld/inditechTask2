const express = require("express");
const cors = require("cors");
require("dotenv").config();

const salesRoutes = require("./routes/sales.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/sales", salesRoutes);

module.exports = app;
