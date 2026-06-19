import express from "express";
import {
  getNotifications,
  markAsRead,
  createTestNotification,
} from "../controllers/notification.controller";

import { authenticate } from "../middleware/auth.middleware";

const router = express.Router();

router.get(
  "/",
  authenticate,
  getNotifications
);

router.put(
  "/:id/read",
  authenticate,
  markAsRead
);
router.post(
  "/test",
  createTestNotification
);

export default router;