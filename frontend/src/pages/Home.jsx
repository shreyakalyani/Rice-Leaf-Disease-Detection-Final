import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div>
      {/* Header */}
      <header style={styles.header}>
        <h2 style={styles.logo}>Rice Leaf Disease Detection</h2>

        <div style={styles.burger} onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>

        <nav
          style={{
            ...styles.nav,
            display: menuOpen ? "flex" : ""
          }}
        >
          <button
            style={{
              ...styles.navBtn,
              borderBottom:
                location.pathname === "/login"
                  ? "2px solid white"
                  : "none"
            }}
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button
            style={{
              ...styles.navBtn,
              borderBottom:
                location.pathname === "/signup"
                  ? "2px solid white"
                  : "none"
            }}
            onClick={() => navigate("/signup")}
          >
            Signup
          </button>
        </nav>
      </header>

      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.title}>Smart Rice Leaf Disease Detection 🌾</h1>

          <p style={styles.subtitle}>
            Detect diseases using deep learning models and receive instant treatment recommendations.
          </p>

          <p style={styles.intro}>
            Rice is one of the most important cereal crops and a primary food source
            for over 3.5 billion people worldwide. In India and other Asian countries,
            rice cultivation is a major agricultural and economic activity. Leaf diseases
            can lead to 30–50% yield loss annually if not diagnosed early.
          </p>

          <button
            style={styles.heroBtn}
            onClick={() => navigate("/login")}
          >
            Get Started
          </button>
        </div>
      </section>

      {/* Features */}
      <section style={styles.features}>
        <div style={styles.featureCard}>
          <h3>🌿 AI Disease Detection</h3>
          <p>Upload rice leaf images and identify diseases instantly.</p>
        </div>

        <div style={styles.featureCard}>
          <h3>📈 Prediction History</h3>
          <p>Track all previous disease detections.</p>
        </div>

        <div style={styles.featureCard}>
          <h3>💡 Smart Recommendations</h3>
          <p>Receive treatment guidance for each disease.</p>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerLinks}>
  <span style={styles.link} onClick={() => navigate("/about")}>
    About
  </span>

  <span style={styles.link} onClick={() => navigate("/contact")}>
    Contact
  </span>

  <span style={styles.link} onClick={() => navigate("/privacy")}>
    Privacy Policy
  </span>
</div>

        <h3>Download Our App</h3>

        <div style={styles.storeButtons}>
          <button style={styles.storeBtn}>App Store</button>
          <button style={styles.storeBtn}>Google Play</button>
        </div>

        <p style={styles.copy}>
          © 2026 Rice Leaf Disease Detection. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

const styles = {
  header: {
    position: "sticky",
    top: 0,
    zIndex: 1000,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#111827",
    color: "white",
    flexWrap: "wrap"
  },

  logo: {
    margin: 0
  },

  nav: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  },

  navBtn: {
    background: "transparent",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    paddingBottom: "5px"
  },

  burger: {
    display: "none",
    fontSize: "24px",
    cursor: "pointer"
  },

  hero: {
    minHeight: "85vh",
    backgroundImage:
      "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    padding: "0 8%"
  },

  heroContent: {
    maxWidth: "650px",
    color: "white"
  },

  title: {
    fontSize: "52px",
    fontWeight: "700",
    lineHeight: "1.2"
  },

  subtitle: {
    fontSize: "20px",
    marginTop: "20px",
    lineHeight: "1.6"
  },

  intro: {
    marginTop: "20px",
    fontSize: "16px",
    lineHeight: "1.8",
    color: "#e5e7eb"
  },

  heroBtn: {
    marginTop: "30px",
    padding: "14px 28px",
    border: "none",
    borderRadius: "10px",
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
    fontSize: "16px"
  },

  features: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    padding: "40px 20px"
  },

  featureCard: {
    background: "white",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.08)"
  },

  footer: {
    backgroundColor: "#111827",
    color: "white",
    textAlign: "center",
    padding: "30px 20px"
  },

  footerLinks: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "15px"
  },

  link: {
    cursor: "pointer"
  },

  storeButtons: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    flexWrap: "wrap"
  },

  storeBtn: {
    padding: "10px 20px",
    cursor: "pointer"
  },

  copy: {
    marginTop: "20px",
    fontSize: "14px"
  }
};

export default Home;