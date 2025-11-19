const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected To MongoDB");
  } catch (err) {
    console.log("MongoDB Error:", err.message);
  }
};

module.exports = connectDB;
