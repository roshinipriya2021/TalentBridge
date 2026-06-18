import express from "express";
import {
  createMilestone,
  updateMilestoneStatus,
  getProjectMilestones,
} from "../controllers/milestone.controller";
import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

const router = express.Router();

router.post(
  "/projects/:id/milestones",
  authenticate,
  authorize("CLIENT"),
  createMilestone
);
router.put(
  "/milestones/:id",
  authenticate,
  updateMilestoneStatus
);
router.get(
  "/projects/:id/milestones",
  authenticate,
  getProjectMilestones
);
export default router;