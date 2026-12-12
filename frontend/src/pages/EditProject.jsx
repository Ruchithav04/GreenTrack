import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { ArrowLeft, Save } from "lucide-react";

function EditProject() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    start_date: "",
    end_date: "",
    target: "",
    status: "Planned",
    description: "",
    progress: 0,
  });

  // Fetch existing project
  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await api.get(`/projects/${id}`);

        const project =
          response.data.project ||
          response.data.data ||
          response.data;

        setFormData({
          name: project.name || "",
          location: project.location || "",
          start_date: project.start_date
            ? String(project.start_date).slice(0, 10)
            : "",
          end_date: project.end_date
            ? String(project.end_date).slice(0, 10)
            : "",
          target: project.target || "",
          status: project.status || "Planned",
          description: project.description || "",
          progress: project.progress ?? 0,
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load project details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  // Handle changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Update project
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (formData.end_date < formData.start_date) {
      setError("End date cannot be earlier than start date.");
      return;
    }

    if (
      Number(formData.progress) < 0 ||
      Number(formData.progress) > 100
    ) {
      setError("Progress must be between 0 and 100.");
      return;
    }

    try {
      setSaving(true);

      const response = await api.put(`/projects/${id}`, {
        name: formData.name,
        location: formData.location,
        start_date: formData.start_date,
        end_date: formData.end_date,
        target: formData.target,
        status: formData.status,
        description: formData.description,
        progress: Number(formData.progress),
      });

      if (response.status === 200) {
        alert("Project updated successfully!");
        navigate("/projects");
      }

    } catch (err) {
      console.error("Update project error:", err);

      setError(
        err.response?.data?.message ||
        "Project update failed. Please check your backend."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8">Loading project...</div>;
  }

  return (
    <div className="p-8">

      <div className="flex justify-between items-center mb-6">

        <div>
          <h1 className="text-3xl font-bold text-green-900">
            Edit Project
          </h1>

          <p className="text-gray-600 mt-2">
            Update all environmental project information.
          </p>
        </div>

        <button
          onClick={() => navigate("/projects")}
          className="flex items-center gap-2 border px-4 py-2 rounded-lg hover:bg-gray-100"
        >
          <ArrowLeft size={18} />
          Back
        </button>

      </div>

      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
          {error}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-md p-6">

        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Project Name */}
            <div>
              <label className="block font-semibold mb-2">
                Project Name *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 p-3 rounded-lg"
              />
            </div>

            {/* Location */}
            <div>
              <label className="block font-semibold mb-2">
                Location *
              </label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 p-3 rounded-lg"
              />
            </div>

            {/* Start Date */}
            <div>
              <label className="block font-semibold mb-2">
                Start Date *
              </label>

              <input
                type="date"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 p-3 rounded-lg"
              />
            </div>

            {/* End Date */}
            <div>
              <label className="block font-semibold mb-2">
                End Date *
              </label>

              <input
                type="date"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
                min={formData.start_date || undefined}
                required
                className="w-full border border-gray-300 p-3 rounded-lg"
              />
            </div>

            {/* Target */}
            <div>
              <label className="block font-semibold mb-2">
                Project Target *
              </label>

              <input
                type="text"
                name="target"
                value={formData.target}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 p-3 rounded-lg"
              />
            </div>

            {/* Status */}
            <div>
              <label className="block font-semibold mb-2">
                Project Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg"
              >
                <option value="Planned">Planned</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            {/* Progress */}
            <div>
              <label className="block font-semibold mb-2">
                Project Progress (%)
              </label>

              <input
                type="number"
                name="progress"
                min="0"
                max="100"
                value={formData.progress}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg"
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="block font-semibold mb-2">
                Project Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                placeholder="Describe the environmental project..."
                className="w-full border border-gray-300 p-3 rounded-lg"
              />
            </div>

          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-8">

            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800 disabled:opacity-50"
            >
              <Save size={18} />
              {saving ? "Updating..." : "Update Project"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/projects")}
              className="bg-gray-200 px-6 py-3 rounded-lg hover:bg-gray-300"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditProject;