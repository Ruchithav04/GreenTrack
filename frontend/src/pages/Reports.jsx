import { useEffect, useState } from "react";
import api from "../services/api";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  FolderKanban,
  Sprout,
  CheckCircle,
  Activity,
  Download,
  RefreshCw,
  MapPin,
} from "lucide-react";

function Reports() {
  const [projects, setProjects] = useState([]);
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError("");

      const [projectResponse, dashboardResponse] = await Promise.all([
        api.get("/projects"),
        api.get("/dashboard"),
      ]);

      const projectData = projectResponse.data;

      setProjects(
        Array.isArray(projectData)
          ? projectData
          : projectData.projects || projectData.data || []
      );

      setDashboard(dashboardResponse.data.dashboard);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load reports."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const downloadReport = async () => {
    try {
      const response = await api.get("/reports/projects/export", {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");

      link.href = url;
      link.download = "GreenTrack_Project_Report.csv";

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError("Unable to export report. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-gray-600">
        Loading environmental reports...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <p className="text-red-600 mb-4">{error}</p>

        <button
          onClick={fetchReports}
          className="bg-green-700 text-white px-5 py-2 rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  const stats = dashboard?.projects || {};

  const impacts = dashboard?.environmentalImpact || [];

  const treesMetric = impacts.find(
    (metric) =>
      metric.metric_name?.toLowerCase() === "trees planted"
  );

  const treesPlanted = Number(treesMetric?.totalValue || 0);

  const chartData = projects.map((project) => ({
    name: project.name,
    progress: Number(project.progress || 0),
  }));

  const StatCard = ({ title, value, icon: Icon, description }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-green-100">
      <div className="flex justify-between items-center">

        <div>
          <p className="text-gray-500 text-sm">{title}</p>

          <h2 className="text-3xl font-bold text-green-900 mt-2">
            {value}
          </h2>

          <p className="text-xs text-gray-500 mt-2">
            {description}
          </p>
        </div>

        <div className="bg-green-100 p-4 rounded-full">
          <Icon size={27} className="text-green-700" />
        </div>

      </div>
    </div>
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen">

      {/* Header */}

      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">

        <div>
          <h1 className="text-3xl font-bold text-green-900">
            Environmental Reports
          </h1>

          <p className="text-gray-600 mt-2">
            Monitor environmental projects, progress and impact.
          </p>
        </div>

        <div className="flex gap-3">

          <button
            onClick={fetchReports}
            className="flex items-center gap-2 border border-green-700 text-green-800 px-4 py-3 rounded-lg hover:bg-green-50"
          >
            <RefreshCw size={18} />
            Refresh
          </button>

          <button
            onClick={downloadReport}
            className="flex items-center gap-2 bg-green-700 text-white px-4 py-3 rounded-lg hover:bg-green-800"
          >
            <Download size={18} />
            Export CSV
          </button>

        </div>

      </div>

      {/* Statistics Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatCard
          title="Total Projects"
          value={stats.totalProjects || 0}
          icon={FolderKanban}
          description="All environmental projects"
        />

        <StatCard
          title="Active Projects"
          value={stats.activeProjects || 0}
          icon={Activity}
          description="Currently ongoing"
        />

        <StatCard
          title="Completed Projects"
          value={stats.completedProjects || 0}
          icon={CheckCircle}
          description="Successfully completed"
        />

        <StatCard
          title="Trees Planted"
          value={treesPlanted}
          icon={Sprout}
          description="Recorded environmental metric"
        />

      </div>

      {/* Project Progress Chart */}

      <div className="bg-white p-6 rounded-xl shadow-sm mt-8 border border-gray-100">

        <h2 className="text-xl font-bold text-green-900 mb-2">
          Project Progress Analysis
        </h2>

        <p className="text-gray-500 mb-6 text-sm">
          Completion percentage of each environmental project.
        </p>

        {chartData.length > 0 ? (

          <ResponsiveContainer width="100%" height={320}>

            <BarChart data={chartData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="name"
                tick={{ fontSize: 11 }}
                interval={0}
                angle={-15}
                textAnchor="end"
                height={80}
              />

              <YAxis
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
              />

              <Tooltip
                formatter={(value) => [`${value}%`, "Progress"]}
              />

              <Bar
                dataKey="progress"
                fill="#15803d"
                radius={[6, 6, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        ) : (

          <p className="text-gray-500 py-10 text-center">
            No project data available for the chart.
          </p>

        )}

      </div>

      {/* Project Details */}

      <div className="bg-white rounded-xl shadow-sm mt-8 border border-gray-100 overflow-hidden">

        <div className="p-6 border-b">

          <h2 className="text-xl font-bold text-green-900">
            Environmental Project Details
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Overview of all registered projects.
          </p>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-green-50">

              <tr>
                <th className="p-4">Project Name</th>
                <th className="p-4">Location</th>
                <th className="p-4">Target</th>
                <th className="p-4">Progress</th>
                <th className="p-4">Status</th>
              </tr>

            </thead>

            <tbody>

              {projects.map((project) => (

                <tr key={project.id} className="border-t hover:bg-gray-50">

                  <td className="p-4 font-semibold text-gray-800">
                    {project.name}
                  </td>

                  <td className="p-4 text-gray-600">
                    <span className="flex items-center gap-2">
                      <MapPin size={16} />
                      {project.location}
                    </span>
                  </td>

                  <td className="p-4 text-gray-600">
                    {project.target || "-"}
                  </td>

                  <td className="p-4">

                    <div className="flex items-center gap-2">

                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full"
                          style={{
                            width: `${Math.min(
                              Math.max(Number(project.progress || 0), 0),
                              100
                            )}%`,
                          }}
                        />
                      </div>

                      <span className="text-sm">
                        {project.progress || 0}%
                      </span>

                    </div>

                  </td>

                  <td className="p-4">

                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                      {project.status}
                    </span>

                  </td>

                </tr>

              ))}

              {projects.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-gray-500">
                    No projects available.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* Footer Information */}

      <div className="mt-8 bg-green-50 border border-green-100 p-5 rounded-xl">

        <h2 className="text-lg font-bold text-green-900">
          🌱 GreenTrack Environmental Monitoring
        </h2>

        <p className="text-gray-600 mt-2 text-sm">
          These reports are generated using project and environmental
          metric information stored in the GreenTrack database.
        </p>

      </div>

    </div>
  );
}

export default Reports;