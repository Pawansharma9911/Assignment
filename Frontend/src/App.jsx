import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API = "http://localhost:3000/tickets";

  // Fetch all tickets
  const fetchTickets = async () => {
    try {
      const res = await axios.get(API);
      setTickets(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // Submit ticket
  const handleSubmit = async () => {
    if (!message.trim()) {
      setError("Please enter a message");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await axios.post(`${API}/analyze`, { message });
      setResult(res.data);
      setMessage("");
      fetchTickets();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
      <h2>AI Ticket Triage</h2>

      {/* Input */}
      <textarea
        rows="4"
        placeholder="Enter support ticket..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{ width: "100%", padding: "10px" }}
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{ marginTop: "10px", padding: "10px 20px" }}
      >
        {loading ? "Analyzing..." : "Analyze Ticket"}
      </button>

      {/* Error */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Result */}
      {result && (
        <div style={{ marginTop: "20px", border: "1px solid #ccc", padding: "10px" }}>
          <h3>Result</h3>
          <p><strong>Category:</strong> {result.category}</p>
          <p><strong>Priority:</strong> {result.priority}</p>
          <p><strong>Confidence:</strong> {result.confidence}</p>
          <p><strong>Keywords:</strong> {result.keywords?.join(", ")}</p>
        </div>
      )}

      {/* Ticket List */}
      <h3 style={{ marginTop: "30px" }}>Previous Tickets</h3>

      {tickets.length === 0 ? (
        <p>No tickets yet</p>
      ) : (
        <table border="1" cellPadding="10" width="100%">
          <thead>
            <tr>
              <th>Message</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Confidence</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t._id}>
                <td>{t.message}</td>
                <td>{t.category}</td>
                <td>{t.priority}</td>
                <td>{t.confidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;