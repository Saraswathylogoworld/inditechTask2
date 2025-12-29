const axios = require("axios");

async function fetchSalesData() {
  const response = await axios.get(
    "http://api.petpooja.com/V1/orders/get_sales_data/",
    {
      params: {
        app_key: process.env.API_KEY,
        app_secret: process.env.API_SECRET,
        access_token: process.env.ACCESS_TOKEN,
        restID: process.env.REST_ID,
        from_date: "2025-01-20 00:00:00",
        to_date: "2025-01-20 23:59:59"
      }
    }
  );

  return response.data; // axios already parses JSON
}

module.exports = fetchSalesData;
