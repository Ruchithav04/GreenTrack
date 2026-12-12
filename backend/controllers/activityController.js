import db from "../config/database.js";

import {
    getAllActivities,
    getActivitiesByProject,
    createActivity
} from "../models/activityModel.js";

// GET ALL ACTIVITIES
export const fetchActivities = async (req, res) => {
    try {
        const activities = await getAllActivities();

        res.status(200).json({
            success: true,
            count: activities.length,
            activities
        });
    } catch (error) {
        console.error("GET ACTIVITIES ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch activities",
            error: error.message
        });
    }
};

// GET ACTIVITIES BY PROJECT
export const fetchActivitiesByProject = async (req, res) => {
    try {
        const { projectId } = req.params;

        const activities = await getActivitiesByProject(projectId);

        res.status(200).json({
            success: true,
            count: activities.length,
            activities
        });
    } catch (error) {
        console.error("GET PROJECT ACTIVITIES ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch project activities",
            error: error.message
        });
    }
};

// CREATE ACTIVITY
export const addActivity = async (req, res) => {
    try {
        const {
            project_id,
            title,
            description,
            activity_date
        } = req.body;

        // Validate required fields
        if (!project_id || !title || !activity_date) {
            return res.status(400).json({
                success: false,
                message: "Project ID, title and activity date are required"
            });
        }

        // Validate project ID
        if (!Number.isInteger(Number(project_id)) || Number(project_id) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        // Check whether project exists
        const [projects] = await db.execute(
            "SELECT id FROM projects WHERE id = ?",
            [project_id]
        );

        if (projects.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        // Create activity
        const activityId = await createActivity({
            project_id,
            title,
            description,
            activity_date
        });

        res.status(201).json({
            success: true,
            message: "Activity created successfully",
            activityId
        });

    } catch (error) {
        console.error("CREATE ACTIVITY ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to create activity",
            error: error.message
        });
    }
};