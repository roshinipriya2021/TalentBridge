import express from "express";

import {
  fundWallet,
  createEscrow,
  releasePayment,
  getPaymentHistory,
} from "../controllers/payment.controller";

import { authenticate } from "../middleware/auth.middleware";

const router = express.Router();

router.post(
  "/fund",
  authenticate,
  fundWallet
);

router.post(
  "/escrow",
  authenticate,
  createEscrow
);

router.put(
  "/release/:id",
  authenticate,
  releasePayment
);

router.get(
  "/history",
  authenticate,
  getPaymentHistory
);

export default router;