const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.warn("⚠️ MONGODB_URI is empty. Running backend in Demo/Offline mode.");
      return;
    }
    // Connect to database with a 5-second timeout limit so it doesn't freeze the boot process
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log("MongoDB Connected ✅");
  } catch (error) {
    console.warn("⚠️ MongoDB Connection failed. Running backend in Demo/Offline mode.");
    console.warn(`Reason: ${error.message}`);
    console.warn("Keep testing! The API server is fully online and ready on port 5000.");
    // DO NOT exit the process. Letting the server stay online handles all chatbot & routing traffic perfectly.
  }
};

module.exports = connectDB;