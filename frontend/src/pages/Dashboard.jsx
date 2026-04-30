import React from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userId");
    navigate("/login");
  };

  const data = [
    { model: "InceptionResNetV2", accuracy: 97.2 },
    { model: "ResNet50", accuracy: 95.8 },
    { model: "EfficientNetB0", accuracy: 93.5 },
    { model: "EfficientNetB4", accuracy: 91.6 },
    { model: "MobileNetV2", accuracy: 90.7 },
    
    ];

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <header style={styles.header}>
        <h2 style={styles.logo}>Rice Leaf Disease Detection</h2>

        <button style={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </header>

      {/* Hero */}
      <section style={styles.hero}>
        <h1>Welcome Back 👋</h1>
        <p>Monitor rice leaf health using deep learning models.</p>
      </section>

      {/* Cards */}
      <section style={styles.grid}>
        <div
          style={styles.card}
          onClick={() => navigate("/predict")}
        >
          <h3>🌿 Disease Detection</h3>
          <p>Upload rice leaf image and detect disease instantly.</p>
        </div>

        <div
          style={styles.card}
          onClick={() => navigate("/history")}
        >
          <h3>📈 Prediction History</h3>
          <p>Check all saved prediction records.</p>
        </div>
      </section>

      {/* Chart */}
      <section style={styles.chartSection}>
        <h2 style={styles.chartTitle}>Model Comparison 📊</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="model" />
            <YAxis domain={[85, 100]} />
            <Tooltip />
            <Bar dataKey="accuracy" fill="#60a5fa" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </section>

      {/* Circular Metrics */}
      <section style={styles.metricsBox}>
      <div style={styles.metricCard}>
          <div style={styles.circle}>97.2%</div>
          <h3>InceptionResNetV2</h3>
          <p>Highest performing hybrid architecture</p>
      </div>

      <div style={styles.metricCard}>
          <div style={styles.circle}>95.8%</div>
          <h3>ResNet50</h3>
          <p>Deep feature extraction model</p>
      </div>

      <div style={styles.metricCard}>
          <div style={styles.circle}>93.5%</div>
          <h3>EfficientNetB0</h3>
          <p>Balanced efficient architecture</p>
      </div>

      <div style={styles.metricCard}>
          <div style={styles.circle}>91.6%</div>
          <h3>EfficientNetB4</h3>
          <p>High-capacity efficient feature learning model</p>
        </div>


        <div style={styles.metricCard}>
          <div style={styles.circle}>90.7%</div>
          <h3>MobileNetV2</h3>
          <p>Lightweight mobile deployment model</p>
        </div>

        

  </section>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f9fafb"
  },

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

  logoutBtn: {
    background: "#ef4444",
    border: "none",
    color: "white",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer"
  },

  hero: {
    textAlign: "center",
    padding: "60px 20px",
    background: "linear-gradient(135deg, #dbeafe, #dcfce7)"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
    padding: "30px"
  },

  card: {
    background: "white",
    padding: "30px",
    borderRadius: "18px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    cursor: "pointer",
    transition: "0.3s"
  },

  chartSection: {
    background: "white",
    margin: "20px 30px",
    padding: "30px",
    borderRadius: "20px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
  },

  chartTitle: {
    textAlign: "center",
    marginBottom: "20px"
  },

  metricsBox: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    padding: "30px"
  },

  metricCard: {
    background: "white",
    padding: "25px",
    borderRadius: "18px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    textAlign: "center"
  },

  circle: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    background: "#2563eb",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 15px",
    fontSize: "22px",
    fontWeight: "bold"
  }
};

export default Dashboard;