import mongoose from "mongoose";

export const connectDB = async () => {
      try {
            await mongoose.connect("mongodb://127.0.0.1:27017/watermelon_sync");
            console.log("✅ MongoDB connected");
      } catch (err) {
            console.error("❌ MongoDB connection failed", err);
      }
};
