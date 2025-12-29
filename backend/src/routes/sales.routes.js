const express = require("express");
const fetchSalesData = require("../services/fetchSales.service");

const router = express.Router();   // ✅ THIS WAS MISSING

router.get("/fetch", async (req, res) => {
  try {
    const data = await fetchSalesData();
    res.json(data);                // ✅ send REAL JSON
  } catch (error) {
    console.error("❌ API ERROR:", error.response?.data || error.message);
    res.status(500).json({
      error: "Petpooja API failed",
      details: error.response?.data || error.message
    });
  }
});

module.exports = router;
