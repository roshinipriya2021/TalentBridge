import express from "express";
import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "../controllers/project.controller";
import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

const router = express.Router();

router.post(
  "/",
  authenticate,
  authorize("CLIENT"),
  createProject
);
router.get("/", getProjects);
router.get("/:id", getProjectById);
router.put(
  "/:id",
  authenticate,
  authorize("CLIENT"),
  updateProject
);
router.delete(
  "/:id",
  authenticate,
  authorize("CLIENT"),
  deleteProject
);
export default router;