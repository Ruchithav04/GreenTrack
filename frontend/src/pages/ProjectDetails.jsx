import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { ArrowLeft, Pencil } from "lucide-react";

function ProjectDetails() {
  const { user } = useContext(AuthContext);
const isAdmin = user?.role === "Admin";
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await api.get(`/projects/${id}`);

        setProject(response.data.project);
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

  const formatDate = (date) => {
    if (!date) return "Not provided";

    const value = String(date).slice(0, 10);
    const [year, month, day] = value.split("-");

    return `${day}-${month}-${year}`;
  };

  if (loading) {
    return <div className="p-8">Loading project details...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-600">{error}</div>;
  }

  if (!project) {
    return <div className="p-8">Project not found.</div>;
  }

  return (
    <div className="p-8">

      {/* Heading */}
      <div className="flex justify-between items-center mb-6">

        <div>
          <h1 className="text-3xl font-bold text-green-900">
            Project Details
          </h1>

          <p className="text-gray-600 mt-2">
            Complete information about this environmental project.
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

      {/* Details Card */}
      <div className="bg-white rounded-xl shadow-md p-7">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-green-800">
            {project.name}
          </h2>

          <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold">
            {project.status}
          </span>
        </div>

        {/* All Project Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <Detail
            label="Project Name"
            value={project.name}
          />

          <Detail
            label="Location"
            value={project.location}
          />

          <Detail
            label="Start Date"
            value={formatDate(project.start_date)}
          />

          <Detail
            label="End Date"
            value={formatDate(project.end_date)}
          />

          <Detail
            label="Project Target"
            value={project.target}
          />

          <Detail
            label="Project Status"
            value={project.status}
          />

          <Detail
            label="Project Progress"
            value={`${project.progress ?? 0}%`}
          />

          <div className="md:col-span-2">
            <Detail
              label="Project Description"
              value={project.description || "No description provided"}
            />
          </div>

        </div>

        {/* Progress Bar */}
        <div className="mt-8">

          <div className="flex justify-between mb-2">
            <span className="font-semibold text-gray-700">
              Overall Project Progress
            </span>

            <span className="font-bold text-green-800">
              {project.progress ?? 0}%
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-green-600 h-3 rounded-full"
              style={{
                width: `${Math.min(
                  100,
                  Math.max(0, Number(project.progress) || 0)
                )}%`,
              }}
            />
          </div>

        </div>

        {/* Edit Button */}
        {/* Edit Button - Admin only */}
{isAdmin && (
  <div className="mt-8">
    <button
      onClick={() => navigate(`/edit-project/${project.id}`)}
      className="flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800"
    >
      <Pencil size={18} />
      Edit Project
    </button>
  </div>
)}

      </div>

    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <p className="text-sm font-semibold text-gray-500 mb-2">
        {label}
      </p>

      <div className="bg-gray-50 border border-gray-100 p-4 rounded-lg text-gray-900 font-medium">
        {value || "Not provided"}
      </div>
    </div>
  );
}

export default ProjectDetails;