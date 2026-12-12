import db from "../config/database.js";

// GET ALL ACTIVITIES
export const getAllActivities = async () => {
    const [rows] = await db.execute(`
        SELECT 
            a.*,
            p.name AS project_name
        FROM activities a
        JOIN projects p ON a.project_id = p.id
        ORDER BY a.created_at DESC
    `);

    return rows;
};

// GET ACTIVITIES BY PROJECT
export const getActivitiesByProject = async (projectId) => {
    const [rows] = await db.execute(
        `SELECT * FROM activities
         WHERE project_id = ?
         ORDER BY created_at DESC`,
        [projectId]
    );

    return rows;
};

// CREATE ACTIVITY
export const createActivity = async (activity) => {
    const {
        project_id,
        title,
        description,
        activity_date
    } = activity;

    const [result] = await db.execute(
        `INSERT INTO activities
        (project_id, title, description, activity_date)
        VALUES (?, ?, ?, ?)`,
        [project_id, title, description, activity_date]
    );

    return result.insertId;
};