import express from "express";

import {
    fetchProjects,
    fetchProjectById,
    addProject,
    editProject,
    removeProject
} from "../controllers/projectController.js";

import { verifyToken } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(verifyToken);

// All logged-in users can view projects
router.get("/", fetchProjects);
router.get("/:id", fetchProjectById);

// All logged-in users can add projects
router.post("/", addProject);

// Only Admin can edit or delete projects
router.put("/:id", authorizeRoles("Admin"), editProject);
router.delete("/:id", authorizeRoles("Admin"), removeProject);

export default router;