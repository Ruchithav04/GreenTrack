import { useEffect, useState } from "react";
import api from "../services/api";

function Activities() {
  const [activities, setActivities] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const [formData, setFormData] = useState({
    project_id: "",
    title: "",
    description: "",
    activity_date: todayString,
    trees_planted: "",
  });

  const fetchData = async () => {
    try {
      setLoading(true);

      const [activityResponse, projectResponse] = await Promise.all([
        api.get("/activities"),
        api.get("/projects"),
      ]);

      setActivities(activityResponse.data.activities || activityResponse.data);
      setProjects(projectResponse.data.projects || projectResponse.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load activities or projects.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!formData.project_id || !formData.title.trim()) {
      setError("Please select a project and enter an activity title.");
      return;
    }

    if (formData.activity_date > todayString) {
      setError("Future dates are not allowed. Enter the actual activity date.");
      return;
    }

    const treeCount = Number(formData.trees_planted || 0);

    if (!Number.isInteger(treeCount) || treeCount < 0) {
      setError("Enter a valid number of trees.");
      return;
    }

    try {
      // Save the activity
      await api.post("/activities", {
        project_id: Number(formData.project_id),
        title: formData.title,
        description: formData.description,
        activity_date: formData.activity_date,
      });

      // If trees were planted, record the environmental metric too.
      if (treeCount > 0) {
        await api.post("/metrics", {
          project_id: Number(formData.project_id),
          metric_name: "Trees Planted",
          metric_value: treeCount,
          unit: "trees",
        });
      }

      setMessage("Activity recorded successfully!");

      setFormData({
        project_id: "",
        title: "",
        description: "",
        activity_date: todayString,
        trees_planted: "",
      });

      await fetchData();
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          "Unable to record activity. Please try again."
      );
    }
  };

  return (
    <div className="p-6 md:p-8">
      <h1 className="text-3xl font-bold text-green-900 mb-6">
        Project Activities
      </h1>

      {/* Add Activity Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
        <h2 className="text-xl font-bold text-green-900 mb-5">
          Record New Activity
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium mb-2">
              Select Project
            </label>

            <select
              name="project_id"
              value={formData.project_id}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              required
            >
              <option value="">Choose a project</option>

              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-medium mb-2">
              Activity Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Example: Planted 25 additional trees"
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the work completed..."
              className="w-full border rounded-lg p-3"
              rows="3"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Activity Date
            </label>

            <input
              type="date"
              name="activity_date"
              value={formData.activity_date}
              onChange={handleChange}
              max={todayString}
              className="w-full border rounded-lg p-3"
              required
            />

            <p className="text-sm text-gray-500 mt-1">
              Only today or previous dates are allowed.
            </p>
          </div>

          <div>
            <label className="block font-medium mb-2">
              Additional Trees Planted
            </label>

            <input
              type="number"
              name="trees_planted"
              value={formData.trees_planted}
              onChange={handleChange}
              min="0"
              step="1"
              placeholder="Example: 25"
              className="w-full border rounded-lg p-3"
            />

            <p className="text-sm text-gray-500 mt-1">
              Enter the number of additional trees planted in this activity.
            </p>
          </div>

          {error && (
            <p className="text-red-600">{error}</p>
          )}

          {message && (
            <p className="text-green-700">{message}</p>
          )}

          <button
            type="submit"
            className="bg-green-800 text-white px-6 py-3 rounded-lg hover:bg-green-900"
          >
            Record Activity
          </button>
        </form>
      </div>

      {/* Activity History */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold text-green-900">
            Recent Activities
          </h2>

          <button
            onClick={fetchData}
            className="text-green-700 font-medium"
          >
            ↻ Refresh
          </button>
        </div>

        {loading ? (
          <p>Loading activities...</p>
        ) : activities.length === 0 ? (
          <p className="text-gray-500">No activities recorded yet.</p>
        ) : (
          activities.map((activity) => (
            <div
              key={activity.id}
              className="border-b py-4"
            >
              <div className="flex justify-between gap-4">
                <p className="font-medium text-gray-800">
                  🌱 {activity.title}
                </p>

                <p className="text-gray-600 text-sm whitespace-nowrap">
                  {activity.activity_date
                    ? new Date(activity.activity_date).toLocaleDateString("en-IN")
                    : ""}
                </p>
              </div>

              <p className="text-gray-600 mt-1">
                {activity.project_name ||
                  projects.find(
                    (project) => project.id === activity.project_id
                  )?.name ||
                  "Project"}
              </p>

              {activity.description && (
                <p className="text-gray-500 text-sm mt-1">
                  {activity.description}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Activities;