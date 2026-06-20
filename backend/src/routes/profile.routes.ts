import express from "express";

import {
  getProfile,
  updateProfile,
  getUserProfile,
} from "../controllers/profile.controller";

import { authenticate } from "../middleware/auth.middleware";

const router = express.Router();

router.get(
  "/",
  authenticate,
  getProfile
);

router.put(
  "/",
  authenticate,
  updateProfile
);
router.get(
  "/user/:id",
  getUserProfile
);
export default router;