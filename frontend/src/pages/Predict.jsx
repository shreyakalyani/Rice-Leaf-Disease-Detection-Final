import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Predict() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const solutions = {
    bacterial_leaf_blight: "Use copper fungicide",
    brown_spot: "Apply potassium fertilizer",
    leaf_blast: "Use tricyclazole spray",
    leaf_scald: "Remove infected leaves",
    narrow_brown_spot: "Balanced nitrogen fertilizer",
    healthy: "Leaf is healthy"
  };

  const handlePredict = async () => {
    const formData = new FormData();

    formData.append("image", image);
    formData.append("model", "efficientnetb4");
    formData.append("userId", localStorage.getItem("userId"));

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/detect",
        formData
      );

      setResult(res.data);

    } catch (err) {
      setResult({
        disease: "Prediction failed",
        confidence: 0
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <header style={styles.header}>
        <h2 style={styles.logo}>Rice Leaf Disease Detection</h2>

        <button
          style={styles.backBtn}
          onClick={() => navigate("/dashboard")}
        >
          Back
        </button>
      </header>

      <div style={styles.container}>
        <div style={styles.card}>
          <h2>Rice Leaf Disease Prediction 🌾</h2>

          <input
            type="file"
            onChange={(e) => {
              setImage(e.target.files[0]);
              setPreview(URL.createObjectURL(e.target.files[0]));
            }}
          />

          {preview && (
            <img
              src={preview}
              alt="preview"
              style={styles.image}
            />
          )}

          <button style={styles.button} onClick={handlePredict}>
            {loading ? "Predicting..." : "Predict"}
          </button>

          {result && (
            <div style={styles.resultBox}>
              <h3>Disease: {result.disease}</h3>
              <h3>Confidence: {result.confidence}%</h3>

              {solutions[result.disease] && (
                <>
                  <h3>Recommendation:</h3>
                  <p>{solutions[result.disease]}</p>
                </>
              )}
            </div>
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
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f3f4f6"
  },

  card: {
    background: "white",
    padding: "40px",
    borderRadius: "16px",
    width: "450px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
  },

  image: {
    width: "220px",
    height: "220px",
    objectFit: "cover",
    borderRadius: "12px",
    alignSelf: "center"
  },

  button: {
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#16a34a",
    color: "white",
    cursor: "pointer"
  },

  resultBox: {
    background: "#f9fafb",
    padding: "20px",
    borderRadius: "12px"
  }
};

export default Predict;