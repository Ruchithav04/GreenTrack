import db from "../config/database.js";
import { generateCSV } from "../services/exportService.js";

export const getProjectReport = async (req, res, next) => {
  try {
    const [projects] = await db.execute(`
      SELECT
        id,
        name,
        location,
        start_date,
        end_date,
        target,
        progress,
        status,
        created_at
      FROM projects
      ORDER BY created_at DESC
    `);

    res.status(200).json({
      success: true,
      count: projects.length,
      projects
    });
  } catch (error) {
    next(error);
  }
};

export const exportProjectReport = async (req, res, next) => {
  try {
    const [projects] = await db.execute(`
      SELECT
        id,
        name,
        location,
        start_date,
        end_date,
        target,
        progress,
        status
      FROM projects
      ORDER BY created_at DESC
    `);

    const csv = generateCSV(projects);

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="greentrack-project-report.csv"'
    );

    res.status(200).send(csv);
  } catch (error) {
    next(error);
  }
};