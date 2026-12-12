import express from "express";

import {
  fetchUsers,
  fetchUserById,
  changeUserRole,
  removeUser,
  fetchMyProfile
} from "../controllers/userController.js";

import { verifyToken } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// All routes require login
router.use(verifyToken);

// All logged-in users can view their own profile
router.get("/me", fetchMyProfile);

// Only Admin can manage other users
router.use(authorizeRoles("Admin"));

router.get("/", fetchUsers);
router.get("/:id", fetchUserById);
router.patch("/:id/role", changeUserRole);
router.delete("/:id", removeUser);

export default router;