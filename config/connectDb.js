const mongoose = require("mongoose");
const config = require("./env");

const connectDB = () => {
  mongoose.connect(config.mongoURI);
};

module.exports = connectDB;
