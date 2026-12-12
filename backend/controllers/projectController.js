import db from "../config/database.js";
import {
    getAllProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject
} from "../models/projectModel.js";
import {
    createNotificationForAllUsers
} from "../models/notificationModel.js";
// GET ALL PROJECTS
export const fetchProjects = async (req, res) => {
    try {
        const projects = await getAllProjects();

        res.json({
            success: true,
            count: projects.length,
            projects
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch projects"
        });
    }
};

// GET PROJECT BY ID
export const fetchProjectById = async (req, res) => {
    try {
        const project = await getProjectById(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.json({
            success: true,
            project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch project"
        });
    }
};

// CREATE PROJECT
// CREATE PROJECT
export const addProject = async (req, res) => {
    try {
        const {
            name,
            description,
            location,
            start_date,
            end_date,
            target,
            progress = 0,
            status = "Planned"
        } = req.body;

        if (!name || !location || !start_date || !end_date) {
            return res.status(400).json({
                success: false,
                message: "Name, location and project dates are required"
            });
        }

        const validStatuses = ["Planned", "Ongoing", "Completed"];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project status"
            });
        }

        if (
            !Number.isInteger(Number(progress)) ||
            Number(progress) < 0 ||
            Number(progress) > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Progress must be between 0 and 100"
            });
        }

        if (new Date(end_date) < new Date(start_date)) {
            return res.status(400).json({
                success: false,
                message: "End date cannot be before start date"
            });
        }

        const result = await createProject({
            name,
            description,
            location,
            start_date,
            end_date,
            target,
            progress: Number(progress),
            status
        });
// Notify all registered users
await createNotificationForAllUsers(
    `New environmental project "${name}" has been created at ${location}.`
);
        res.status(201).json({
            success: true,
            message: "Project created successfully",
            projectId: result.insertId
        });

    } catch (error) {
        console.error("CREATE PROJECT ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to create project",
            error: error.message
        });
    }
};

// UPDATE PROJECT
export const editProject = async (req, res, next) => {
    try {
        const projectId = Number(req.params.id);

        if (!Number.isInteger(projectId) || projectId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        const {
            name,
            description,
            location,
            start_date,
            end_date,
            target,
            status
        } = req.body;

        // Validate required fields
        if (!name || !location || !start_date || !end_date || !target || !status) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required project fields"
            });
        }

        const allowedStatuses = ["Planned", "Ongoing", "Completed"];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project status"
            });
        }

        // Check whether project exists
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

        // Calculate progress using the recorded tree metrics
        const [metricRows] = await db.execute(
            `SELECT COALESCE(SUM(metric_value), 0) AS totalTrees
             FROM environmental_metrics
             WHERE project_id = ?
             AND LOWER(metric_name) = 'trees planted'`,
            [projectId]
        );

        const totalTrees = Number(metricRows[0].totalTrees);

        // Extract numeric target, for example "1000 trees" -> 1000
        const targetNumber = Number(String(target).match(/\d+(\.\d+)?/)?.[0]);

        if (!Number.isFinite(targetNumber) || targetNumber <= 0) {
            return res.status(400).json({
                success: false,
                message: "Target must contain a valid positive number"
            });
        }

        const progress = Math.min(
            100,
            Math.round((totalTrees / targetNumber) * 100)
        );

        const updatedProject = await updateProject(projectId, {
            name,
            description,
            location,
            start_date,
            end_date,
            target,
            progress,
            status
        });

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            progress,
            project: updatedProject
        });

    } catch (error) {
        console.error("UPDATE PROJECT ERROR:", error);
        next(error);
    }
};

// DELETE PROJECT
export const removeProject = async (req, res) => {
    try {
        const result = await deleteProject(req.params.id);

if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.json({
            success: true,
            message: "Project deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to delete project"
        });
    }
};