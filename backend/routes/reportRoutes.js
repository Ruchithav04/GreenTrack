import express from "express";

import {
  getProjectReport,
  exportProjectReport
} from "../controllers/reportController.js";

import { verifyToken } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(verifyToken);
router.use(authorizeRoles("Admin", "Manager", "Staff"));

router.get("/projects", getProjectReport);
router.get("/projects/export", exportProjectReport);

export default router;