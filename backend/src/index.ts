import express from "express";
import cors from "cors";
import { connectDB } from "./db";
import { syncRouter } from "./routes/sync";

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use("/sync", syncRouter);

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
