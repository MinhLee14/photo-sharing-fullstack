const mongoose = require("mongoose");
require("dotenv").config();

async function dbConnect() {
  if (!process.env.DB_URL) {
    throw new Error("DB_URL is not set. Add it to photo-sharing-server/.env.");
  }

  await mongoose.connect(process.env.DB_URL);
  console.log("Successfully connected to MongoDB Atlas!");
}

module.exports = dbConnect;
