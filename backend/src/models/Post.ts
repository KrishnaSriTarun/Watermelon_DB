import mongoose from "mongoose";

const PostSchema = new mongoose.Schema({
      id: { type: String, required: true, unique: true },
      title: { type: String, required: true },
      body: { type: String, required: true },
      category: { type: String, required: true },

      created_at: { type: Number, required: true },
      updated_at: { type: Number, required: true },

      user_id: { type: String, required: false } // FK
});

export const Post = mongoose.model("Post", PostSchema);
