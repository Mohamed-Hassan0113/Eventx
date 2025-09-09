import express from "express";
import cors from "cors";
import morgan from "morgan";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import eventRoutes from "./routes/event.routes.js";
import ticketRoutes from "./routes/ticket.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const port = process.env.PORT || 4000;
const mongo = process.env.MONGO_URI;

// DB
mongoose
   .connect(mongo)
   .then(() => {
      console.log("MongoDB connected");
   })
   .catch((e) => {
      console.error("MongoDB error", e.message);
      process.exit(1);
   });

app.get("/", (_req, res) => res.json({ ok: true, name: "EventX Studio API" }));
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/analytics", analyticsRoutes);

app.use((err, _req, res, _next) => {
   console.error(err);
   res.status(err.status || 500).json({
      message: err.message || "Server error",
   });
});

app.listen(port, () => console.log(`API listening on :${port}`));
