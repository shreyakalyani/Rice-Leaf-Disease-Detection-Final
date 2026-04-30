import React from "react";
import { useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h2>About Our Project</h2>

        <button style={styles.backBtn} onClick={() => navigate("/")}>
          Back
        </button>
      </header>

      <div style={styles.card}>
        <h1>Rice Leaf Disease Detection 🌾</h1>

        <p>
          Rice Leaf Disease Detection is an AI-powered agricultural web platform
          designed to help farmers, researchers, and agricultural experts identify
          rice leaf diseases quickly and accurately using deep learning technology.
        </p>

        <p>
          The application uses trained convolutional neural network models such as
          EfficientNetB4, MobileNetV2, EfficientNetB0, ResNet50 and InceptionV2
          to classify rice leaf diseases from uploaded images.
        </p>

        <p>
          The goal of this project is to support early disease diagnosis so that
          proper treatment can be applied before severe crop damage occurs.
        </p>

        <p>
          Our platform also provides disease history tracking, confidence scores,
          model comparison, and treatment recommendations to improve practical usability.
        </p>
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
    alignItems: "center",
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
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    lineHeight: "1.8"
  }
};

export default About;