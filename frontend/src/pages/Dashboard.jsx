import { useEffect, useState } from "react";
import api from "../services/api";
import StatCard from "../components/StatCard";
import ProgressBar from "../components/ProgressBar";

// Extract numeric target from values such as "1000 trees"
const getTargetNumber = (target) => {
  const match = String(target || "").match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : 0;
};

// Calculate trees planted for a particular project
const getTreesForProject = (projectId, metrics) => {
  return metrics
    .filter(
      (metric) =>
        Number(metric.project_id) === Number(projectId) &&
        metric.metric_name?.toLowerCase() === "trees planted"
    )
    .reduce(
      (total, metric) => total + Number(metric.metric_value || 0),
      0
    );
};

// Calculate individual project progress
const getProjectProgress = (project, metrics) => {
  const target = getTargetNumber(project.target);

  if (!target) {
    return Number(project.progress || 0);
  }

  const treesPlanted = getTreesForProject(project.id, metrics);

  return Math.min(
    100,
    Math.round((treesPlanted / target) * 100)
  );
};

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [projects, setProjects] = useState([]);
  const [metrics, setMetrics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      const [dashboardResponse, projectResponse, metricResponse] =
        await Promise.all([
          api.get("/dashboard"),
          api.get("/projects"),
          api.get("/metrics"),
        ]);

      setDashboard(
        dashboardResponse.data.dashboard || dashboardResponse.data
      );

      setProjects(projectResponse.data.projects || []);
      setMetrics(metricResponse.data.metrics || []);

      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();

    const interval = setInterval(fetchDashboard, 10000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <div className="p-8">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-600">{error}</div>;
  }

  const stats = dashboard?.projects || {};

  // Calculate total trees and total targets
  const totalTrees = metrics
    .filter(
      (metric) =>
        metric.metric_name?.toLowerCase() === "trees planted"
    )
    .reduce(
      (total, metric) => total + Number(metric.metric_value || 0),
      0
    );

  const totalTarget = projects.reduce(
    (total, project) =>
      total + getTargetNumber(project.target),
    0
  );

  // Weighted overall progress
  const overallProgress =
    totalTarget > 0
      ? Math.min(
          100,
          Math.round((totalTrees / totalTarget) * 100)
        )
      : 0;

  const treesPlanted = totalTrees;

  return (
    <div className="p-8">

      {/* Dashboard Header */}

      <div className="flex justify-between items-center mb-6">

        <div>
          <h1 className="text-3xl font-bold text-green-900 mb-2">
            Dashboard
          </h1>

          <p className="text-gray-600">
            Overview of environmental projects and activities.
          </p>
        </div>

        <button
          onClick={fetchDashboard}
          className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800"
        >
          Refresh
        </button>

      </div>

      {/* Statistics Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatCard
          title="Total Projects"
          value={stats.totalProjects || projects.length}
          icon="🌳"
        />

        <StatCard
          title="Active Projects"
          value={stats.activeProjects || 0}
          icon="🌱"
        />

        <StatCard
          title="Completed Projects"
          value={stats.completedProjects || 0}
          icon="✅"
        />

        <StatCard
          title="Trees Planted"
          value={treesPlanted}
          icon="🌲"
        />

      </div>

      {/* Overall Project Progress */}

      <div className="bg-white p-6 rounded-xl shadow-sm mt-8">

        <h2 className="text-xl font-bold text-green-900 mb-4">
          Overall Project Progress
        </h2>

        <div className="flex justify-between mb-2">

          <span>
            {treesPlanted} / {totalTarget} Trees
          </span>

          <span className="font-bold text-green-700">
            {overallProgress}%
          </span>

        </div>

        <ProgressBar percentage={overallProgress} />

      </div>

      {/* Tree Plantation Achievement */}

      <div className="bg-white p-6 rounded-xl shadow-sm mt-8">

        <h2 className="text-xl font-bold text-green-900 mb-4">
          Tree Plantation Achievement
        </h2>

        <div className="flex justify-between mb-2">

          <span>
            {treesPlanted} / {totalTarget} Trees Planted
          </span>

          <span className="font-bold text-green-700">
            {overallProgress}%
          </span>

        </div>

        <ProgressBar percentage={overallProgress} />

      </div>

      {/* Project Overview */}

      <div className="bg-white p-6 rounded-xl shadow-sm mt-8">

        <h2 className="text-xl font-bold text-green-900 mb-4">
          Project Overview
        </h2>

        <p className="py-2">
          Planned Projects: {stats.plannedProjects || 0}
        </p>

        <p className="py-2">
          Average Project Progress: {overallProgress}%
        </p>

        <p className="py-2">
          Total Activities: {dashboard?.totalActivities || 0}
        </p>

        <p className="py-2">
          Total Users: {dashboard?.totalUsers || 0}
        </p>

      </div>

      {/* Individual Project Progress */}

      <div className="bg-white p-6 rounded-xl shadow-sm mt-8">

        <h2 className="text-xl font-bold text-green-900 mb-4">
          Individual Project Progress
        </h2>

        {projects.length > 0 ? (

          projects.map((project) => {

            const projectTrees = getTreesForProject(
              project.id,
              metrics
            );

            const projectTarget = getTargetNumber(
              project.target
            );

            const progress = getProjectProgress(
              project,
              metrics
            );

            return (
              <div key={project.id} className="mb-6">

                <div className="flex justify-between mb-2">

                  <div>
                    <p className="font-semibold text-gray-800">
                      {project.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      {project.location}
                    </p>
                  </div>

                  <span className="font-bold text-green-700">
                    {progress}%
                  </span>

                </div>

                <ProgressBar percentage={progress} />

                <p className="text-sm text-gray-500 mt-2">
                  {projectTrees} / {projectTarget} trees planted
                </p>

              </div>
            );

          })

        ) : (

          <p className="text-gray-500">
            No projects available.
          </p>

        )}

      </div>

      {/* Recent Activities */}

      <div className="bg-white p-6 rounded-xl shadow-sm mt-8">

        <h2 className="text-xl font-bold text-green-900 mb-4">
          Recent Activities
        </h2>

        {dashboard?.recentActivities?.length > 0 ? (

          dashboard.recentActivities.map((activity) => (

            <div key={activity.id} className="border-b py-3">

              <p className="font-medium text-gray-800">
                🌱 {activity.title}
              </p>

              <p className="text-gray-600 text-sm">
                {activity.description}
              </p>

              <p className="text-gray-500 text-sm">
                Project: {activity.project_name}
              </p>

            </div>

          ))

        ) : (

          <p className="text-gray-500">
            No recent activities available.
          </p>

        )}

      </div>

    </div>
  );
}

export default Dashboard;