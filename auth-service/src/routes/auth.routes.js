import express from "express";

import {
  register,
  login,
  verifyToken
} from "../controllers/auth.controller.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    service: "Auth Service",
    status: "Running"
  });
});
router.post("/register", register);

router.post("/login", login);

router.post("/verify", verifyToken);

export default router;