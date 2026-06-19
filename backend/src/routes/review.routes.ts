import express from "express";
import {
  createReview,
  getUserReviews,
} from "../controllers/review.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = express.Router();

router.post(
  "/",
  authenticate,
  createReview
);

router.get(
  "/users/:id",
  getUserReviews
);

export default router;