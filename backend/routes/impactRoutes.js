import express from "express";

import {
    fetchAllMetrics,
    fetchMetricsByProject,
    addMetric
} from "../controllers/impactController.js";

import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(verifyToken);

router.get("/", fetchAllMetrics);

router.get("/project/:projectId", fetchMetricsByProject);

router.post("/", addMetric);

export default router;