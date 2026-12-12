import express from "express";

import {
    addNotification,
    fetchNotifications,
    readNotification,
    readAllNotifications
} from "../controllers/notificationController.js";

import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(verifyToken);

router.get("/", fetchNotifications);

router.post("/", addNotification);

router.patch("/read-all", readAllNotifications);

router.patch("/:id/read", readNotification);

export default router;