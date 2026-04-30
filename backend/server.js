const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/riceleaf")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => {
    console.error(err.message);
    process.exit(1);
  });

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/detect", require("./routes/detect"));
app.use("/api/feedback", require("./routes/feedback"));

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});