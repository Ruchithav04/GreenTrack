import db from "../config/database.js";

import {
    getAllMetrics,
    getMetricsByProject,
    createMetric
} from "../models/impactModel.js";

// GET ALL ENVIRONMENTAL METRICS
export const fetchAllMetrics = async (req, res, next) => {
    try {
        const metrics = await getAllMetrics();

        res.status(200).json({
            success: true,
            count: metrics.length,
            metrics
        });

    } catch (error) {
        console.error("GET METRICS ERROR:", error);
        next(error);
    }
};


// GET METRICS BY PROJECT
export const fetchMetricsByProject = async (req, res, next) => {
    try {
        const projectId = Number(req.params.projectId);

        if (!Number.isInteger(projectId) || projectId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        const [projects] = await db.execute(
            "SELECT id FROM projects WHERE id = ?",
            [projectId]
        );

        if (projects.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const metrics = await getMetricsByProject(projectId);

        res.status(200).json({
            success: true,
            count: metrics.length,
            metrics
        });

    } catch (error) {
        console.error("GET PROJECT METRICS ERROR:", error);
        next(error);
    }
};


// CREATE ENVIRONMENTAL METRIC
export const addMetric = async (req, res, next) => {
    try {
        const {
            project_id,
            metric_name,
            metric_value,
            unit
        } = req.body;

        if (
            !project_id ||
            !metric_name ||
            metric_value === undefined ||
            metric_value === null
        ) {
            return res.status(400).json({
                success: false,
                message: "Project ID, metric name and metric value are required"
            });
        }

        const projectId = Number(project_id);
        const value = Number(metric_value);
        const metricName = metric_name.trim();

        if (!Number.isInteger(projectId) || projectId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        if (!Number.isFinite(value) || value < 0) {
            return res.status(400).json({
                success: false,
                message: "Metric value must be a valid non-negative number"
            });
        }

        // Check whether project exists and get its target
        const [projects] = await db.execute(
            "SELECT id, target FROM projects WHERE id = ?",
            [projectId]
        );

        if (projects.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        // Insert environmental metric
        const metricId = await createMetric({
            project_id: projectId,
            metric_name: metricName,
            metric_value: value,
            unit: unit || null
        });

        // Update progress only for tree plantation metrics
        if (metricName.toLowerCase() === "trees planted") {

            const [metrics] = await db.execute(
                `SELECT COALESCE(SUM(metric_value), 0) AS totalTrees
                 FROM environmental_metrics
                 WHERE project_id = ?
                 AND LOWER(metric_name) = 'trees planted'`,
                [projectId]
            );

            const totalTrees = Number(metrics[0].totalTrees);

            // Extract numerical target, e.g. 1000 from "1000 trees"
            const targetMatch = String(projects[0].target || "")
                .replace(/,/g, "")
                .match(/\d+(\.\d+)?/);

            const target = targetMatch
                ? Number(targetMatch[0])
                : 0;

            const progress = target > 0
                ? Math.min(100, Math.round((totalTrees / target) * 100))
                : 0;

            // Save calculated progress in projects table
            await db.execute(
                "UPDATE projects SET progress = ? WHERE id = ?",
                [progress, projectId]
            );
        }

        res.status(201).json({
            success: true,
            message: "Metric added and project progress updated successfully",
            metricId
        });

    } catch (error) {
        console.error("CREATE METRIC ERROR:", error);
        next(error);
    }
};