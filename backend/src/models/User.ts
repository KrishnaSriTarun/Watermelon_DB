import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
      id: { type: String, required: true, unique: true },  // WatermelonDB ID
      name: { type: String, required: true },
      email: { type: String, required: true },

      // REQUIRED for WatermelonDB sync
      updated_at: { type: Number, required: true }
});

export const User = mongoose.model("User", UserSchema);
