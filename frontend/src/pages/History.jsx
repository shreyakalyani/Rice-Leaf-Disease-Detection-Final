import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function History() {
  const [history, setHistory] = useState([]);
  const [filter, setFilter] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    const userId = localStorage.getItem("userId");

    const res = await axios.get(
      `http://localhost:5000/api/detect/history/${userId}`
    );

    const sorted = res.data.reverse();
    setHistory(sorted);
  };

  const deleteHistory = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/detect/${id}`
    );

    fetchHistory();
  };

  const filteredHistory = filter
    ? history.filter((item) =>
        item.disease.toLowerCase().includes(filter.toLowerCase())
      )
    : history;

  return (
    <div>
      {/* Navbar */}
      <header style={styles.header}>
        <h2 style={styles.logo}>Rice Leaf Disease Detection</h2>

        <button
          style={styles.backBtn}
          onClick={() => navigate("/dashboard")}
        >
          Back
        </button>
      </header>

      {/* History Section */}
      <div style={styles.container}>
        <div style={styles.cardWrapper}>
          <h2>Prediction History 📈</h2>

          {/* Filter */}
          <input
            style={styles.input}
            placeholder="Filter by disease..."
            onChange={(e) => setFilter(e.target.value)}
          />

          {filteredHistory.length === 0 ? (
            <p>No predictions yet.</p>
          ) : (
            filteredHistory.map((item) => (
              <div key={item._id} style={styles.card}>
                {/* Image */}
                {item.image && (
                  <img
                    src={`http://localhost:5000/uploads/${item.image}`}
                    alt="leaf"
                    style={styles.image}
                  />
                )}

                {/* Details */}
                <div style={styles.info}>
                  <h3>{item.disease}</h3>
                  
                  <p><strong>Confidence:</strong> {item.confidence}%</p>
                  <p>
                    <strong>Date:</strong>{" "}
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                </div>

                {/* Delete */}
                <button
                  style={styles.deleteBtn}
                  onClick={() => deleteHistory(item._id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    background: "#111827",
    color: "white"
  },

  logo: {
    margin: 0
  },

  backBtn: {
    background: "#2563eb",
    border: "none",
    color: "white",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer"
  },

  container: {
    minHeight: "90vh",
    background: "#f3f4f6",
    padding: "30px",
    display: "flex",
    justifyContent: "center"
  },

  cardWrapper: {
    width: "100%",
    maxWidth: "800px"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "20px",
    borderRadius: "8px",
    border: "1px solid #d1d5db"
  },

  card: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
    background: "white",
    marginTop: "15px",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 6px 12px rgba(0,0,0,0.08)",
    flexWrap: "wrap"
  },

  image: {
    width: "100px",
    height: "100px",
    objectFit: "cover",
    borderRadius: "10px"
  },

  info: {
    flex: 1
  },

  deleteBtn: {
    background: "#ef4444",
    border: "none",
    color: "white",
    padding: "10px 14px",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default History;