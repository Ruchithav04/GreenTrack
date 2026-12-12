import { useEffect, useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

import {
  Users as UsersIcon,
  Trash2,
  RefreshCw,
  UserCircle,
  Mail,
  ShieldCheck,
  CalendarDays,
  Hash
} from "lucide-react";

function Users() {
  const { user } = useContext(AuthContext);

  const isAdmin = user?.role === "Admin";

  const [users, setUsers] = useState([]);
  const [profile, setProfile] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ADMIN: Fetch all users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/users");

      setUsers(response.data.users || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  // MANAGER / STAFF: Fetch own profile
  const fetchMyProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/users/me");

      setProfile(response.data.profile);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load profile."
      );
    } finally {
      setLoading(false);
    }
  };

  // Load page based on role
  useEffect(() => {
    if (!user) return;

    if (isAdmin) {
      fetchUsers();
    } else {
      fetchMyProfile();
    }
  }, [user?.role]);

  // Change user role (Admin only)
  const handleRoleChange = async (userId, newRole) => {
    try {
      setError("");
      setSuccess("");

      await api.patch(`/users/${userId}/role`, {
        role: newRole,
      });

      setSuccess("User role updated successfully!");

      await fetchUsers();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update user role."
      );
    }
  };

  // Delete user (Admin only)
  const handleDelete = async (userId, userName) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to remove ${userName}?`
    );

    if (!confirmDelete) return;

    try {
      setError("");
      setSuccess("");

      await api.delete(`/users/${userId}`);

      setSuccess("User removed successfully!");

      await fetchUsers();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to remove user."
      );
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="p-8">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  // Error state
  if (error && !profile && !isAdmin) {
    return (
      <div className="p-8">
        <p className="bg-red-100 text-red-700 p-4 rounded-lg">
          {error}
        </p>
      </div>
    );
  }

  // =====================================
  // MANAGER AND STAFF: MY PROFILE
  // =====================================

  if (!isAdmin) {
    if (!profile) {
      return (
        <div className="p-8">
          <p>Profile not found.</p>
        </div>
      );
    }

    return (
      <div className="p-8">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-green-900">
            My Profile
          </h1>

          <p className="text-gray-600 mt-2">
            View your personal and account information.
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-sm border max-w-3xl overflow-hidden">

          {/* Profile Header */}
          <div className="bg-green-800 p-8 text-white">

            <div className="flex items-center gap-5">

              <div className="w-20 h-20 rounded-full bg-white text-green-800 flex items-center justify-center">
                <UserCircle size={55} />
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  {profile.name}
                </h2>

                <p className="text-green-100 mt-1">
                  {profile.role}
                </p>

                <span className="inline-block mt-3 bg-green-700 px-3 py-1 rounded-full text-sm">
                  Active Account
                </span>
              </div>

            </div>
          </div>

          {/* Personal Information */}
          <div className="p-8">

            <h3 className="text-lg font-semibold text-gray-800 mb-6">
              Personal Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Name */}
              <div className="flex items-start gap-3">
                <UserCircle className="text-green-700 mt-1" />

                <div>
                  <p className="text-sm text-gray-500">
                    Full Name
                  </p>

                  <p className="font-medium text-gray-800">
                    {profile.name}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <Mail className="text-green-700 mt-1" />

                <div>
                  <p className="text-sm text-gray-500">
                    Email Address
                  </p>

                  <p className="font-medium text-gray-800">
                    {profile.email}
                  </p>
                </div>
              </div>

              {/* Role */}
              <div className="flex items-start gap-3">
                <ShieldCheck className="text-green-700 mt-1" />

                <div>
                  <p className="text-sm text-gray-500">
                    Account Role
                  </p>

                  <p className="font-medium text-gray-800">
                    {profile.role}
                  </p>
                </div>
              </div>

              {/* User ID */}
              <div className="flex items-start gap-3">
                <Hash className="text-green-700 mt-1" />

                <div>
                  <p className="text-sm text-gray-500">
                    User ID
                  </p>

                  <p className="font-medium text-gray-800">
                    {profile.id}
                  </p>
                </div>
              </div>

              {/* Account Created */}
              <div className="flex items-start gap-3">
                <CalendarDays className="text-green-700 mt-1" />

                <div>
                  <p className="text-sm text-gray-500">
                    Account Created
                  </p>

                  <p className="font-medium text-gray-800">
                    {profile.created_at
                      ? new Date(profile.created_at).toLocaleDateString()
                      : "Not available"}
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>

        <p className="text-sm text-gray-500 mt-6">
          Your profile information is retrieved securely from your GreenTrack account.
        </p>

      </div>
    );
  }

  // =====================================
  // ADMIN: USER MANAGEMENT
  // =====================================

  return (
    <div className="p-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">

        <div>
          <h1 className="text-3xl font-bold text-green-900">
            User Management
          </h1>

          <p className="text-gray-600 mt-2">
            Manage GreenTrack users and their roles.
          </p>
        </div>

        <button
          onClick={fetchUsers}
          className="flex items-center gap-2 border px-4 py-3 rounded-lg hover:bg-gray-100"
        >
          <RefreshCw size={18} />
          Refresh
        </button>

      </div>

      {/* Messages */}
      {error && (
        <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
          {error}
        </p>
      )}

      {success && (
        <p className="bg-green-100 text-green-700 p-3 rounded-lg mb-4">
          {success}
        </p>
      )}

      {/* User Count */}
      <div className="bg-green-50 rounded-xl p-5 mb-6 flex items-center gap-4">

        <div className="bg-green-100 p-3 rounded-lg">
          <UsersIcon className="text-green-800" size={28} />
        </div>

        <div>
          <p className="text-gray-600">
            Total Registered Users
          </p>

          <h2 className="text-2xl font-bold text-green-900">
            {users.length}
          </h2>
        </div>

      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

        {users.length === 0 ? (
          <p className="p-6 text-gray-600">
            No registered users found.
          </p>
        ) : (

          <table className="w-full text-left">

            <thead className="bg-green-100">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>

              {users.map((user) => (

                <tr key={user.id} className="border-t hover:bg-gray-50">

                  <td className="p-4 font-medium">
                    {user.name}
                  </td>

                  <td className="p-4 text-gray-600">
                    {user.email}
                  </td>

                  <td className="p-4">

                    <select
                      value={user.role}
                      onChange={(e) =>
                        handleRoleChange(user.id, e.target.value)
                      }
                      className="border rounded-lg p-2"
                    >
                      <option value="Admin">Admin</option>
                      <option value="Manager">Manager</option>
                      <option value="Staff">Staff</option>
                    </select>

                  </td>

                  <td className="p-4 text-center">

                    <button
                      onClick={() =>
                        handleDelete(user.id, user.name)
                      }
                      title="Remove User"
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={19} />
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        )}

      </div>

    </div>
  );
}

export default Users;