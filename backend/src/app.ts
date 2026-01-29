import express from "express";
import cors from "cors";
import auctionRoutes from "./modules/auction/auction.route.js";
import { authRouter } from "./modules/auth/auth.route.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth",authRouter);
app.use("/items", auctionRoutes);

app.use((err: any, req: any, res: any, next: any) => {
  console.error(err);
  res.status(500).json({ message: err.message || "Server error" });
});

export default app;
