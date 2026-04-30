const express = require("express");
const router = express.Router();
const multer = require("multer");
const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");

const Detection = require("../models/Detection");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/", upload.single("image"), async (req, res) => {
  try {
    const form = new FormData();

    form.append("file", fs.createReadStream(req.file.path));
    form.append("model", "efficientnetb4");

    const response = await axios.post(
      "http://127.0.0.1:8000/predict",
      form,
      {
        headers: form.getHeaders()
      }
    );

    const detection = new Detection({
      userId: req.body.userId || "demo-user",
      disease: response.data.disease,
      confidence: response.data.confidence,
      image: req.file.filename
    });

    await detection.save();

    res.json(response.data);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

router.get("/history/:userId", async (req, res) => {
  try {
    const history = await Detection.find({
      userId: req.params.userId
    });

    res.json(history);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Detection.findByIdAndDelete(req.params.id);

    res.json({
      message: "Deleted successfully"
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

module.exports = router;