import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProject } from "../services/projectService";

function AddProject() {
  const navigate = useNavigate();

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

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !formData.name.trim() ||
      !formData.location.trim() ||
      !formData.start_date ||
      !formData.end_date
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (formData.end_date < formData.start_date) {
      setError("End date cannot be before the start date.");
      return;
    }

    try {
      setLoading(true);

      await createProject({
        ...formData,
        progress: Number(formData.progress),
      });

      setSuccess("Project created successfully!");

      setTimeout(() => {
        navigate("/projects");
      }, 1000);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create project. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-8">

      <h1 className="text-3xl font-bold text-green-900 mb-2">
        Add New Environmental Project
      </h1>

      <p className="text-gray-600 mb-8">
        Enter the details of your environmental project.
      </p>

      <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm max-w-3xl">

        <form onSubmit={handleSubmit}>

          <div className="mb-5">
            <label className="block font-semibold mb-2 text-gray-800">
              Project Name *
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Example: Tree Plantation Drive"
              className="w-full border p-3 rounded-lg"
              required
            />
          </div>

          <div className="mb-5">
            <label className="block font-semibold mb-2 text-gray-800">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the project..."
              rows="3"
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <div className="mb-5">
            <label className="block font-semibold mb-2 text-gray-800">
              Location *
            </label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Example: Tumakuru, Karnataka"
              className="w-full border p-3 rounded-lg"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">

            <div>
              <label className="block font-semibold mb-2 text-gray-800">
                Start Date *
              </label>

              <input
                type="date"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
                required
              />
            </div>

            <div>
              <label className="block font-semibold mb-2 text-gray-800">
                End Date *
              </label>

              <input
                type="date"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
                required
              />
            </div>

          </div>

          <div className="mb-5">
            <label className="block font-semibold mb-2 text-gray-800">
              Project Target
            </label>

            <input
              type="text"
              name="target"
              value={formData.target}
              onChange={handleChange}
              placeholder="Example: 1000 trees"
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <div className="mb-5">
            <label className="block font-semibold mb-2 text-gray-800">
              Initial Progress (%)
            </label>

            <input
              type="number"
              name="progress"
              value={formData.progress}
              onChange={handleChange}
              min="0"
              max="100"
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <div className="mb-6">
            <label className="block font-semibold mb-2 text-gray-800">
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

          {error && (
            <p className="text-red-600 mb-4">{error}</p>
          )}

          {success && (
            <p className="text-green-700 mb-4">{success}</p>
          )}

          <div className="flex gap-4">

            <button
              type="submit"
              disabled={loading}
              className="bg-green-800 text-white px-6 py-3 rounded-lg hover:bg-green-900 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Create Project"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/projects")}
              className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default AddProject;