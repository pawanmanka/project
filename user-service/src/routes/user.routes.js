import express from "express";
import { getProfile } from "../controllers/user.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
const router = express.Router();
// router.use(authMiddleware);
router.get("/", (req, res) => {
  res.json({
    service: "User Service",
    status: "Running"
  });
});
router.get("/profile",authMiddleware, getProfile);

export default router;