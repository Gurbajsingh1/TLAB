const mongoose = require("mongoose");

const winnerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: false,
    },
    branch: {
      type: String,
      required: false,
    },
    year: {
      type: String,
      required: false,
    },
    achievement: {
      type: String,
      required: false,
    },
    description: {
      type: String,
    },
    image: {
      type: String, // store image URL
    },
  },
  { timestamps: true }
);

const Winner = mongoose.model("Winner", winnerSchema);
module.exports = Winner;
