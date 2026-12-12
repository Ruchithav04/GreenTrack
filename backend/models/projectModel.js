
import db from "../config/database.js";

// Get all projects
export const getAllProjects = async () => {
  const [rows] = await db.execute(
    "SELECT * FROM projects ORDER BY created_at DESC"
  );

  return rows;
};

// Get project by ID
export const getProjectById = async (id) => {
  const [rows] = await db.execute(
    "SELECT * FROM projects WHERE id = ?",
    [id]
  );

  return rows[0];
};

// Create a new project
export const createProject = async (project) => {
  const {
    name,
    description,
    location,
    start_date,
    end_date,
    target,
    progress,
    status,
  } = project;

  const [result] = await db.execute(
    `INSERT INTO projects
    (name, description, location, start_date, end_date, target, progress, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      name,
      description || null,
      location,
      start_date,
      end_date,
      target || null,
      progress ?? 0,
      status || "Planned",
    ]
  );

  return result;
};

// Update an existing project
export const updateProject = async (id, project) => {
  const {
    name,
    description,
    location,
    start_date,
    end_date,
    target,
    progress,
    status,
  } = project;

  const [result] = await db.execute(
    `UPDATE projects
     SET name = ?,
         description = ?,
         location = ?,
         start_date = ?,
         end_date = ?,
         target = ?,
         progress = ?,
         status = ?
     WHERE id = ?`,
    [
      name,
      description || null,
      location,
      start_date,
      end_date,
      target || null,
      progress ?? 0,
      status || "Planned",
      id,
    ]
  );

  return result;
};

// Delete a project
export const deleteProject = async (id) => {
  const [result] = await db.execute(
    "DELETE FROM projects WHERE id = ?",
    [id]
  );

  return result;
};
