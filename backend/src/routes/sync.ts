import express, { Request, Response } from "express";
import { Post } from "../models/Post";
import { User } from "../models/User";

export const syncRouter = express.Router();

syncRouter.get("/pull", async (req: Request, res: Response) => {
      const lastPulledAt = Number(req.query.lastPulledAt || 0);

      let posts;
      let users;

      if (lastPulledAt === 0) {
            posts = await Post.find();
            users = await User.find();
      } else {
            posts = await Post.find({ updated_at: { $gt: lastPulledAt } });
            users = await User.find({ updated_at: { $gt: lastPulledAt } });
      }

      res.json({
            changes: {
                  posts: { created: posts, updated: [], deleted: [] },
                  users: { created: users, updated: [], deleted: [] }
            },
            timestamp: Date.now()
      });
});

syncRouter.post("/push", async (req: Request, res: Response) => {
      const { posts, users } = req.body;

      for (const p of posts.created) {
            await Post.findOneAndUpdate(
                  { id: p.id },
                  { ...p },
                  { upsert: true }
            );
      }

      for (const p of posts.updated) {
            await Post.findOneAndUpdate(
                  { id: p.id },
                  { ...p }
            );
      }

      for (const id of posts.deleted) {
            await Post.deleteOne({ id });
      }

      for (const u of users.created) {
            await User.findOneAndUpdate(
                  { id: u.id },
                  { ...u },
                  { upsert: true }
            );
      }

      for (const u of users.updated) {
            await User.findOneAndUpdate(
                  { id: u.id },
                  { ...u }
            );
      }

      for (const id of users.deleted) {
            await User.deleteOne({ id });
      }

      res.json({ success: true });
});
