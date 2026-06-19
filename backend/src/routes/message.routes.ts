import express from "express";

import {
  sendMessage,
  getMessages,
} from "../controllers/message.controller";

import { authenticate } from "../middleware/auth.middleware";

const router = express.Router();

router.post(
  "/",
  authenticate,
  sendMessage
);

router.get(
  "/:userId",
  authenticate,
  getMessages
);

export default router;