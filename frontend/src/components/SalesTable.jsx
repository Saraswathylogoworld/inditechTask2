import { useEffect, useState } from "react";
import axios from "axios";

function SalesTable() {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch data from backend
  const fetchSales = async () => {
    try {
      setLoading(true);
      setError("");

      // Call backend API
      const res = await axios.get(
        "http://localhost:5000/api/sales/fetch"
      );

      console.log("API RESPONSE 👉", res.data);

      // Petpooja response structure
      setSales(res.data.data || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch sales data");
      setLoading(false);
    }
  };

  // Auto fetch on page load
  useEffect(() => {
    fetchSales();
  }, []);

  return (
    <div>
      <h2>Sales Data</h2>

      <button onClick={fetchSales} disabled={loading}>
        {loading ? "Loading..." : "Fetch Sales"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <table border="1" style={{ marginTop: "10px" }}>
        <thead>
          <tr>
            <th>Receipt</th>
            <th>Date</th>
            <th>Net Sale</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {sales.length === 0 && !loading ? (
            <tr>
              <td colSpan="4">No data found</td>
            </tr>
          ) : (
            sales.map((s, index) => (
              <tr key={index}>
                <td>{s.receipt_number}</td>
                <td>{s.receipt_date}</td>
                <td>{s.net_sale}</td>
                <td>{s.transaction_status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default SalesTable;
