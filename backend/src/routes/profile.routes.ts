import express from "express";

import {
  getProfile,
  updateProfile,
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

export default router;