import express from "express";

import {
    fetchActivities,
    fetchActivitiesByProject,
    addActivity
} from "../controllers/activityController.js";

import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// All activity routes require authentication
router.use(verifyToken);

// GET all activities
router.get("/", fetchActivities);

// GET activities by project ID
router.get("/project/:projectId", fetchActivitiesByProject);

// CREATE activity
router.post("/", addActivity);

export default router;