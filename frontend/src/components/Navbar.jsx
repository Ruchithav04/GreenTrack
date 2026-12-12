import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Bell, CheckCheck } from "lucide-react";
import api from "../services/api";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationError, setNotificationError] = useState("");

  // Fetch notifications
  const fetchNotifications = async () => {
    try {
      const response = await api.get("/notifications");

      setNotifications(response.data.notifications || []);
      setNotificationError("");
    } catch (error) {
      console.error("Unable to fetch notifications:", error);
      setNotificationError("Unable to load notifications.");
    }
  };

  useEffect(() => {
    if (user) {
      fetchNotifications();
    }
  }, [user]);

  // Calculate unread notifications
  const unreadCount = notifications.filter(
  (notification) => Number(notification.is_read) === 0
).length;

  // Mark one notification as read
  const handleMarkAsRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);

      setNotifications((previous) =>
        previous.map((notification) =>
          notification.id === id
            ? { ...notification, is_read: 1 }
            : notification
        )
      );
    } catch (error) {
      console.error("Unable to mark notification as read:", error);
    }
  };

  // Mark all notifications as read
  const handleMarkAllAsRead = async () => {
    try {
      await api.patch("/notifications/read-all");

      setNotifications((previous) =>
        previous.map((notification) => ({
          ...notification,
          is_read: 1,
        }))
      );
    } catch (error) {
      console.error("Unable to mark all notifications as read:", error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="bg-green-800 text-white px-6 py-4 flex justify-between items-center">

      {/* Logo */}
      <h1 className="text-black font-bold text-3xl md:text-4xl">
        🌱 GreenTrack
      </h1>

      <div className="flex items-center gap-4 md:gap-6">

        {/* Notification Bell */}
        <div className="relative">

          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              if (!showNotifications) fetchNotifications();
            }}
            className="relative p-2 rounded-full hover:bg-green-700"
            title="Notifications"
          >
            <Bell size={24} />

            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full min-w-5 h-5 flex items-center justify-center px-1">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 md:w-96 bg-white text-gray-800 rounded-xl shadow-xl border z-50">

              <div className="flex justify-between items-center p-4 border-b">

                <h2 className="font-bold text-lg">
                  Notifications
                </h2>

                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllAsRead}
                    className="text-green-700 text-sm hover:underline flex items-center gap-1"
                  >
                    <CheckCheck size={16} />
                    Mark all read
                  </button>
                )}

              </div>

              <div className="max-h-80 overflow-y-auto">

                {notificationError ? (
                  <p className="p-5 text-center text-red-600 text-sm">
                    {notificationError}
                  </p>
                ) : notifications.length === 0 ? (
                  <p className="p-6 text-center text-gray-500">
                    No notifications yet.
                  </p>
                ) : (
                  notifications.map((notification) => {

                    const isRead =
                      Boolean(Number(notification.is_read));

                    return (
                      <div
                        key={notification.id}
                        className={`p-4 border-b hover:bg-gray-50 ${
                          !isRead ? "bg-green-50" : ""
                        }`}
                      >

                        <div className="flex justify-between gap-3">

                          <p className="text-sm">
                            {notification.message}
                          </p>

                          {!isRead && (
                            <button
                              onClick={() =>
                                handleMarkAsRead(notification.id)
                              }
                              className="text-xs text-green-700 font-semibold whitespace-nowrap hover:underline"
                            >
                              Mark read
                            </button>
                          )}

                        </div>

                        <p className="text-xs text-gray-400 mt-2">
  {notification.created_at
    ? new Date(notification.created_at).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : ""}
</p>

                      </div>
                    );
                  })
                )}

              </div>

              <button
                onClick={() => setShowNotifications(false)}
                className="w-full p-3 text-center text-sm text-green-700 font-semibold hover:bg-green-50 rounded-b-xl"
              >
                Close
              </button>

            </div>
          )}

        </div>

        {/* Welcome Message */}
        <span className="hidden sm:inline">
          Welcome, {user?.name || user?.role || "User"}
        </span>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="bg-white text-green-800 px-4 py-2 rounded-lg hover:bg-green-100 font-semibold"
        >
          Logout
        </button>

      </div>
    </nav>
  );
}

export default Navbar;