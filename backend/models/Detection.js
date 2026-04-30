const mongoose = require("mongoose");

const DetectionSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: false
  },

  disease: {
    type: String,
    required: true
  },

  confidence: {
    type: Number,
    required: true
  },

  image: {
    type: String,
    required: false
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Detection", DetectionSchema);