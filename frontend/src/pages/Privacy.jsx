import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Privacy() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(null);

  const toggle = (index) => {
    setOpen(open === index ? null : index);
  };

  const sections = [
    {
      title: "📸 Image Usage",
      content:
        "Uploaded images are used only for disease prediction and are not shared with third parties."
    },
    {
      title: "🔐 Data Security",
      content:
        "User credentials are securely stored using encryption techniques such as hashing."
    },
    {
      title: "📊 Data Storage",
      content:
        "Prediction history is stored to improve user experience and allow tracking of results."
    },
    {
      title: "⚠️ Disclaimer",
      content:
        "This platform is intended for educational purposes and should not replace professional agricultural advice."
    }
  ];

  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <h2>Privacy Policy</h2>

        <button style={styles.backBtn} onClick={() => navigate("/")}>
          Back
        </button>
      </header>

      {/* Card */}
      <div style={styles.card}>
        <h1>Your Privacy Matters 🔒</h1>

        {sections.map((item, index) => (
          <div key={index} style={styles.accordion}>
            <div
              style={styles.title}
              onClick={() => toggle(index)}
            >
              {item.title}
            </div>

            {open === index && (
              <p style={styles.content}>{item.content}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f3f4f6",
    padding: "30px"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "30px"
  },

  backBtn: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer"
  },

  card: {
    maxWidth: "850px",
    margin: "auto",
    background: "white",
    padding: "40px",
    borderRadius: "18px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
  },

  accordion: {
    marginTop: "20px",
    borderBottom: "1px solid #e5e7eb",
    paddingBottom: "10px"
  },

  title: {
    fontWeight: "bold",
    cursor: "pointer",
    padding: "10px 0"
  },

  content: {
    marginTop: "10px",
    color: "#4b5563"
  }
};

export default Privacy;