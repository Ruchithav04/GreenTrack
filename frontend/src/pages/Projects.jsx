import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { Eye, Pencil, Trash2, RefreshCw } from "lucide-react";

const calculateProjectProgress = (project, metrics) => {
  const targetMatch = String(project.target || "")
  .replace(/,/g, "")
  .match(/\d+(\.\d+)?/);
  const target = targetMatch ? Number(targetMatch[0]) : 0;

  if (!target) {
    return Number(project.progress || 0);
  }

  const treesPlanted = metrics
    .filter(
      (metric) =>
        Number(metric.project_id) === Number(project.id) &&
        metric.metric_name?.toLowerCase() === "trees planted"
    )
    .reduce(
      (total, metric) => total + Number(metric.metric_value || 0),
      0
    );

  return Math.min(100, Math.round((treesPlanted / target) * 100));
};
function Projects() {
  const { user } = useContext(AuthContext);
const isAdmin = user?.role === "Admin";
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);

  const [metrics, setMetrics] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    location: "",
    start_date: "",
    end_date: "",
    target: "",
    progress: 0,
    status: "Planned",
  });

  // Fetch projects
const fetchProjects = async () => {
  try {
    setLoading(true);

    console.log("Initial project loading started");

    const [projectResponse, metricResponse] = await Promise.all([
      api.get("/projects"),
      api.get("/metrics"),
    ]);

    console.log("Project API response:", projectResponse.data);
    console.log("Metrics API response:", metricResponse.data);

    const projectList = projectResponse.data.projects || [];

    console.log("Projects received:", projectList);

    setProjects(projectList);
    setMetrics(metricResponse.data.metrics || []);
    setError("");

  } catch (err) {
    console.error("PROJECT LOADING FAILED:", err);

    setError(
      err.response?.data?.message || "Unable to load projects."
    );
  } finally {
    setLoading(false);
  }
};
// Automatically fetch projects when the page opens
useEffect(() => {
  fetchProjects();
}, []);

  // Handle form input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add project
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (new Date(formData.end_date) < new Date(formData.start_date)) {
      setError("End date cannot be earlier than start date.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/projects", {
        ...formData,
        progress: Number(formData.progress),
      });

      setSuccess("Project added successfully!");

      setFormData({
        name: "",
        description: "",
        location: "",
        start_date: "",
        end_date: "",
        target: "",
        progress: 0,
        status: "Planned",
      });

      setShowForm(false);

      await fetchProjects();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create project. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Delete project
  const handleDelete = async (id, name) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${name}"? This action cannot be undone.`
    );

    if (!confirmDelete) return;

    try {
      setError("");
      setSuccess("");

      await api.delete(`/projects/${id}`);

      setSuccess("Project deleted successfully!");

      await fetchProjects();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete project. Please try again."
      );
    }
  };

  return (
    <div className="p-8">

      {/* Page Header */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

        <h1 className="text-3xl font-bold text-green-900">
          Environmental Projects
        </h1>

        <div className="flex gap-3">

          <button
            onClick={fetchProjects}
            className="border border-gray-300 px-4 py-3 rounded-lg hover:bg-gray-100 flex items-center gap-2"
          >
            <RefreshCw size={18} />
            Refresh
          </button>

          <button
            onClick={() => {
              setShowForm(!showForm);
              setError("");
              setSuccess("");
            }}
            className="bg-green-700 text-white px-5 py-3 rounded-lg hover:bg-green-800 font-semibold"
          >
            + Add New Project
          </button>

        </div>
      </div>

      {/* Success Message */}
      {success && (
        <p className="text-green-700 bg-green-100 p-3 rounded-lg mb-4">
          {success}
        </p>
      )}

      {/* Error Message */}
      {error && (
        <p className="text-red-600 bg-red-100 p-3 rounded-lg mb-4">
          {error}
        </p>
      )}

      {/* Add Project Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">

          <h2 className="text-xl font-bold text-green-900 mb-5">
            Add Environmental Project
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>
                <label className="block mb-2 font-medium">
                  Project Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Tree Plantation Drive"
                  className="w-full border p-3 rounded-lg"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Location *
                </label>

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  placeholder="Tumkur, Karnataka"
                  className="w-full border p-3 rounded-lg"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Start Date *
                </label>

                <input
                  type="date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleChange}
                  required
                  className="w-full border p-3 rounded-lg"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  End Date *
                </label>

                <input
                  type="date"
                  name="end_date"
                  value={formData.end_date}
                  onChange={handleChange}
                  required
                  className="w-full border p-3 rounded-lg"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Target *
                </label>

                <input
                  type="text"
                  name="target"
                  value={formData.target}
                  onChange={handleChange}
                  required
                  placeholder="1000 trees"
                  className="w-full border p-3 rounded-lg"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Project Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-lg"
                >
                  <option value="Planned">Planned</option>
                  <option value="Ongoing">Ongoing</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block mb-2 font-medium">
                  Project Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Describe the environmental project..."
                  className="w-full border p-3 rounded-lg"
                />
              </div>

            </div>

            <div className="flex gap-3 mt-6">

              <button
                type="submit"
                disabled={loading}
                className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800 disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save Project"}
              </button>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-200 px-6 py-3 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>

            </div>

          </form>
        </div>
      )}

      {/* Projects Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

        {loading ? (
  <p className="p-6 text-gray-600">
    Loading projects...
  </p>
) : projects.length === 0 ? (
          <p className="p-6 text-gray-600">
            No projects found. Click Add New Project to get started.
          </p>
        ) : (

          <table className="w-full text-left">

            <thead className="bg-green-100">
              <tr>
                <th className="p-4">Project Name</th>
                <th className="p-4">Location</th>
                <th className="p-4">Target</th>
                <th className="p-4">Progress</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>

              {projects.map((project) => {
                const progress = calculateProjectProgress(project, metrics);

                return (

                <tr key={project.id} className="border-t hover:bg-gray-50">

                  <td className="p-4 font-medium text-gray-800">
                    {project.name}
                  </td>

                  <td className="p-4 text-gray-700">
                    {project.location}
                  </td>

                  <td className="p-4 text-gray-700">
                    {project.target}
                  </td>

                  <td className="p-4">

                    <div className="flex items-center gap-2">

                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full"
                          style={{
                            width: `${progress}%`,
                          }}
                        />
                      </div>

                      <span className="text-gray-700">
                        {progress}%
                      </span>

                    </div>

                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        project.status === "Completed"
                          ? "bg-green-100 text-green-800"
                          : project.status === "Ongoing"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {project.status}
                    </span>

                  </td>

                  {/* View, Edit and Delete */}
                  <td className="p-4">

                    <div className="flex justify-center items-center gap-3">

                      {/* View */}
                      <button
                        title="View Project"
                        onClick={() =>
                          navigate(`/projects/${project.id}`)
                        }
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Eye size={19} />
                      </button>

                      {/* Edit and Delete - Admin only */}
{isAdmin && (
  <>
    <button
      title="Edit Project"
      onClick={() =>
        navigate(`/edit-project/${project.id}`)
      }
      className="text-green-700 hover:text-green-900"
    >
      <Pencil size={19} />
    </button>

    <button
      title="Delete Project"
      onClick={() =>
        handleDelete(project.id, project.name)
      }
      className="text-red-600 hover:text-red-800"
    >
      <Trash2 size={19} />
    </button>
  </>
)}

                    </div>

                  </td>

                </tr>

              );
            
})}

            </tbody>

          </table>

        )}

      </div>

    </div>
  );
}

export default Projects;