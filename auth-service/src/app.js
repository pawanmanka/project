import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(express.json());

app.use(cors());

app.get("/", (req, res) => {
  res.json({
    service: "Auth Service",
    status: "Running"
  });
});
app.use("/api/auth", authRoutes);

export default app;