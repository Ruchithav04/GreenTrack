import db from "../config/database.js";

export const getAllUsers = async () => {
  const [rows] = await db.execute(
    `SELECT id, name, email, role, created_at
     FROM users
     ORDER BY created_at DESC`
  );

  return rows;
};

export const getUserById = async (id) => {
  const [rows] = await db.execute(
    `SELECT id, name, email, role, created_at
     FROM users
     WHERE id = ?`,
    [id]
  );

  return rows[0];
};

export const updateUserRole = async (id, role) => {
  const [result] = await db.execute(
    "UPDATE users SET role = ? WHERE id = ?",
    [role, id]
  );

  return result;
};

export const deleteUser = async (id) => {
  const [result] = await db.execute(
    "DELETE FROM users WHERE id = ?",
    [id]
  );

  return result;
};