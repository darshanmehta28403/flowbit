const mongoose = require('mongoose');

async function connectDB(){
  const mongoURI = process.env.MONGODB_URI;
  if(!mongoURI) throw new Error("MONGODB_URI is missing from .env");

  mongoose.connection.on("connected", ()=>console.log("MongoDB connected."));
  mongoose.connection.on("error", (error) => console.error("MongoDB error:", error.message));
  mongoose.connection.on("disconnected", () => console.log("MongoDB disconnected."));

  await mongoose.connect(mongoURI, { serverSelectionTimeoutMS: 5000 });
}

module.exports = connectDB;