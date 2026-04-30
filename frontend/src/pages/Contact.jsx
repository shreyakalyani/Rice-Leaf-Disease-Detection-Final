import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Contact() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // You can connect this to backend later
    alert("Message sent successfully ✅");

    setForm({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <h2>Contact</h2>

        <button style={styles.backBtn} onClick={() => navigate("/")}>
          Back
        </button>
      </header>

      {/* Main Card */}
      <div style={styles.card}>
        <h1>Get in Touch 📩</h1>

        <p style={styles.subtitle}>
          Have questions, feedback, or suggestions? We'd love to hear from you.
        </p>

        <div style={styles.grid}>
          {/* Contact Info */}
          <div style={styles.infoBox}>
            <h3>📧 Email</h3>
            <p>support@riceleaf.ai</p>

            <h3 style={{ marginTop: "20px" }}>🌍 Location</h3>
            <p>India</p>

            <h3 style={{ marginTop: "20px" }}>⏱ Support</h3>
            <p>Mon – Fri, 9:00 AM – 6:00 PM</p>
          </div>

          {/* Form */}
          <form style={styles.form} onSubmit={handleSubmit}>
            <input
              style={styles.input}
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              style={styles.input}
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <textarea
              style={styles.textarea}
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button style={styles.submitBtn} type="submit">
              Send Message
            </button>
          </form>
        </div>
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
    marginBottom: "30px",
    alignItems: "center"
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
    maxWidth: "1000px",
    margin: "auto",
    background: "white",
    padding: "40px",
    borderRadius: "18px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
  },

  subtitle: {
    marginTop: "10px",
    marginBottom: "30px",
    color: "#4b5563"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "30px"
  },

  infoBox: {
    background: "#f9fafb",
    padding: "20px",
    borderRadius: "12px",
    lineHeight: "1.7"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db"
  },

  textarea: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    minHeight: "120px"
  },

  submitBtn: {
    background: "#16a34a",
    color: "white",
    border: "none",
    padding: "12px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px"
  }
};

export default Contact;