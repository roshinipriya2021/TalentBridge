import express from "express";

import {
  submitDeliverable,
  approveDeliverable,
  requestChanges,
} from "../controllers/contract.controller";

import { authenticate } from "../middleware/auth.middleware";
import { upload } from "../middleware/upload.middleware";
const router = express.Router();

router.post(
  "/:id/submit",
  authenticate,
  submitDeliverable
);

router.put(
  "/:id/approve",
  authenticate,
  approveDeliverable
);

router.put(
  "/:id/request-changes",
  authenticate,
  requestChanges
);
router.post(
  "/upload",
  upload.single("file"),
  (req, res) => {
    res.json({
      fileUrl:
        "http://localhost:5000/uploads/" +
        req.file?.filename,
    });
  }
);
export default router;