import express from "express";
import {
  createBid,
  getProjectBids,
  acceptBid,
} from "../controllers/bid.controller";
import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

const router = express.Router();

router.post(
  "/projects/:id/bids",
  authenticate,
  authorize("FREELANCER"),
  createBid
);

router.get(
  "/projects/:id/bids",
  authenticate,
  getProjectBids
);
router.put(
  "/bids/:id/accept",
  authenticate,
  authorize("CLIENT"),
  acceptBid
);

export default router;