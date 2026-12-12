import {
    getAllUsers,
    getUserById,
    updateUserRole,
    deleteUser
} from "../models/userModel.js";

// Only these three roles are allowed
const allowedRoles = ["Admin", "Manager", "Staff"];

// GET ALL USERS
export const fetchUsers = async (req, res, next) => {
    try {
        const users = await getAllUsers();

        res.status(200).json({
            success: true,
            count: users.length,
            users
        });
    } catch (error) {
        next(error);
    }
};

// GET USER BY ID
export const fetchUserById = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID."
            });
        }

        const user = await getUserById(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        next(error);
    }
};

// CHANGE USER ROLE
export const changeUserRole = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const { role } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID."
            });
        }

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Role must be Admin, Manager or Staff."
            });
        }

        // Prevent an Admin from changing their own role
        if (id === Number(req.user.id)) {
            return res.status(400).json({
                success: false,
                message: "You cannot change your own role."
            });
        }

        const user = await getUserById(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        // Prevent removal of the last Admin
        if (user.role === "Admin" && role !== "Admin") {
            const users = await getAllUsers();
            const adminCount = users.filter(
                (item) => item.role === "Admin"
            ).length;

            if (adminCount <= 1) {
                return res.status(400).json({
                    success: false,
                    message: "At least one Admin must remain."
                });
            }
        }

        await updateUserRole(id, role);

        res.status(200).json({
            success: true,
            message: `User role updated to ${role} successfully.`
        });

    } catch (error) {
        next(error);
    }
};

// DELETE USER
export const removeUser = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID."
            });
        }

        if (id === Number(req.user.id)) {
            return res.status(400).json({
                success: false,
                message: "You cannot delete your own account."
            });
        }

        const user = await getUserById(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        if (user.role === "Admin") {
            const users = await getAllUsers();
            const adminCount = users.filter(
                (item) => item.role === "Admin"
            ).length;

            if (adminCount <= 1) {
                return res.status(400).json({
                    success: false,
                    message: "You cannot delete the last Admin."
                });
            }
        }

        await deleteUser(id);

        res.status(200).json({
            success: true,
            message: "User deleted successfully."
        });

    } catch (error) {
        next(error);
    }
};
// GET LOGGED-IN USER PROFILE
export const fetchMyProfile = async (req, res, next) => {
    try {
        const id = Number(req.user.id);

        const user = await getUserById(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User profile not found."
            });
        }

        res.status(200).json({
            success: true,
            profile: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                created_at: user.created_at
            }
        });

    } catch (error) {
        next(error);
    }
};