import db from "../config/database.js";

// GET ALL ENVIRONMENTAL METRICS
export const getAllMetrics = async () => {
    const [rows] = await db.execute(`
        SELECT 
            em.*,
            p.name AS project_name
        FROM environmental_metrics em
        JOIN projects p ON em.project_id = p.id
        ORDER BY em.created_at DESC
    `);

    return rows;
};

// GET METRICS BY PROJECT
export const getMetricsByProject = async (projectId) => {
    const [rows] = await db.execute(
        `SELECT *
         FROM environmental_metrics
         WHERE project_id = ?
         ORDER BY created_at DESC`,
        [projectId]
    );

    return rows;
};

// CREATE ENVIRONMENTAL METRIC
export const createMetric = async (metric) => {
    const {
        project_id,
        metric_name,
        metric_value,
        unit
    } = metric;

    const [result] = await db.execute(
        `INSERT INTO environmental_metrics
        (project_id, metric_name, metric_value, unit)
        VALUES (?, ?, ?, ?)`,
        [project_id, metric_name, metric_value, unit]
    );

    return result.insertId;
};