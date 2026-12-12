import db from "../config/database.js";

// CREATE NOTIFICATION
export const createNotification = async (userId, message) => {
    const [result] = await db.execute(
        `INSERT INTO notifications (user_id, message)
         VALUES (?, ?)`,
        [userId, message]
    );

    return result.insertId;
};

// GET USER NOTIFICATIONS
export const getUserNotifications = async (userId) => {
    const [rows] = await db.execute(
        `SELECT * FROM notifications
         WHERE user_id = ?
         ORDER BY created_at DESC`,
        [userId]
    );

    return rows;
};

// MARK NOTIFICATION AS READ
export const markNotificationAsRead = async (id, userId) => {
    const [result] = await db.execute(
        `UPDATE notifications
         SET is_read = TRUE
         WHERE id = ? AND user_id = ?`,
        [id, userId]
    );

    return result.affectedRows;
};

// MARK ALL NOTIFICATIONS AS READ
export const markAllNotificationsAsRead = async (userId) => {
    const [result] = await db.execute(
        `UPDATE notifications
         SET is_read = TRUE
         WHERE user_id = ? AND is_read = FALSE`,
        [userId]
    );

    return result.affectedRows;
};
// GET UNREAD NOTIFICATION COUNT
export const getUnreadNotificationCount = async (userId) => {
    const [rows] = await db.execute(
        `SELECT COUNT(*) AS unreadCount
         FROM notifications
         WHERE user_id = ? AND is_read = FALSE`,
        [userId]
    );

    return Number(rows[0].unreadCount);
};
// CREATE NOTIFICATION FOR ALL USERS
export const createNotificationForAllUsers = async (message) => {
    const [users] = await db.execute(
        "SELECT id FROM users"
    );

    for (const user of users) {
        await db.execute(
            `INSERT INTO notifications (user_id, message)
             VALUES (?, ?)`,
            [user.id, message]
        );
    }

    return users.length;
};