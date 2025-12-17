// config/db.js
import mongoose from "mongoose";

const connectDB = async () => {
  try {

    mongoose.connection.on("connected", () => console.log("Database connected"));
    await mongoose.connect(`${process.env.MONGODB_URI}/quickshow`);

    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    
  }
};

export default connectDB;
