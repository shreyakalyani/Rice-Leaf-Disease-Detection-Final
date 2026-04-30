import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const handleSignup = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password
      });

      alert("Account created successfully ✅");
      navigate("/login");
    } catch (err) {
      alert("Signup failed");
    }
  };

  return (
    <div>
      <header style={styles.header}>
        <h2 style={styles.logo}>Rice Leaf Disease Detection</h2>

        <nav style={styles.nav}>
          <button style={styles.backBtn} onClick={() => navigate("/")}>
            Back
          </button>

          <button style={styles.navBtn} onClick={() => navigate("/login")}>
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

      <div style={styles.container}>
        <div style={styles.card}>
          <h2>Create Account</h2>

          <input
            style={styles.input}
            type="text"
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            style={styles.input}
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button style={styles.button} onClick={handleSignup}>
            Signup
          </button>

          <p style={styles.text}>
            Already have an account?{" "}
            <span style={styles.link} onClick={() => navigate("/login")}>
              Login
            </span>
          </p>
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
  logo: { margin: 0 },
  nav: { display: "flex", gap: "20px", alignItems: "center" },
  navBtn: {
    background: "transparent",
    border: "none",
    color: "white",
    cursor: "pointer"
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
    width: "350px",
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db"
  },
  button: {
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#16a34a",
    color: "white"
  },
  text: { textAlign: "center" },
  link: {
    color: "#16a34a",
    cursor: "pointer"
  }
};

export default Signup;