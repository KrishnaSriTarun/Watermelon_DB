import express, { Request, Response } from "express";
import { Post } from "../models/Post";

export const syncRouter = express.Router();

syncRouter.get("/pull", async (req: Request, res: Response) => {
      const lastPulledAt = Number(req.query.lastPulledAt || 0);
      let posts: any;
      if (lastPulledAt === 0) {
            posts = await Post.find();
      } else {
            posts = await Post.find({
                  updated_at: { $gt: lastPulledAt }
            });
      }

      res.json({
            changes: { posts: { created: posts, updated: [], deleted: [] } },
            timestamp: Date.now()
      });
});

syncRouter.post("/push", async (req: Request, res: Response) => {
      const { posts } = req.body;

      for (const p of posts.created) {
            await Post.findOneAndUpdate({ id: p.id }, { ...p }, { upsert: true });
      }

      for (const p of posts.updated) {
            await Post.findOneAndUpdate({ id: p.id }, { ...p });
      }

      for (const id of posts.deleted) {
            await Post.deleteOne({ id });
      }

      res.json({ success: true });
});
