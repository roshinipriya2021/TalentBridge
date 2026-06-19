import express from "express";

import {
  getAllUsers,
  verifyUser,
  banUser,
  unbanUser,
} from "../controllers/admin.controller";

import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

const router = express.Router();

router.get(
  "/users",
  authenticate,
  authorize("ADMIN"),
  getAllUsers
);

router.put(
  "/users/:id/verify",
  authenticate,
  authorize("ADMIN"),
  verifyUser
);

router.put(
  "/users/:id/ban",
  authenticate,
  authorize("ADMIN"),
  banUser
);

router.put(
  "/users/:id/unban",
  authenticate,
  authorize("ADMIN"),
  unbanUser
);

export default router;