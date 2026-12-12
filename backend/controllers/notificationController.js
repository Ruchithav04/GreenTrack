import {
    createNotification,
    getUserNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead
} from "../models/notificationModel.js";

// CREATE NOTIFICATION
export const addNotification = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Notification message is required"
            });
        }

        const notificationId = await createNotification(
            req.user.id,
            message.trim()
        );

        res.status(201).json({
            success: true,
            message: "Notification created successfully",
            notificationId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to create notification"
        });
    }
};

// GET NOTIFICATIONS
export const fetchNotifications = async (req, res) => {
    try {
        const notifications = await getUserNotifications(req.user.id);

        res.json({
            success: true,
            count: notifications.length,
            notifications
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch notifications"
        });
    }
};

// MARK ONE AS READ
export const readNotification = async (req, res) => {
    try {
        const affectedRows = await markNotificationAsRead(
            req.params.id,
            req.user.id
        );

        if (affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        res.json({
            success: true,
            message: "Notification marked as read"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to update notification"
        });
    }
};

// MARK ALL AS READ
export const readAllNotifications = async (req, res) => {
    try {
        const updatedCount = await markAllNotificationsAsRead(req.user.id);

        res.json({
            success: true,
            message: "All notifications marked as read",
            updatedCount
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to update notifications"
        });
    }
};
