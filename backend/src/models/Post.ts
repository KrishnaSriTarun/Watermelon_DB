import mongoose from "mongoose";

const PostSchema = new mongoose.Schema({
      id: { type: String, required: true },     
      title: String,
      body: String,
      category: String,
      created_at: Number,
      updated_at: Number,
});

export const Post = mongoose.model("Post", PostSchema);
