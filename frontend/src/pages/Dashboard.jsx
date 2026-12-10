import StatCard from "../components/StatCard";
import ProgressBar from "../components/ProgressBar";

function Dashboard() {
  return (
    <div>

      <h1 className="text-3xl font-bold text-green-900 mb-2">
        Dashboard
      </h1>

      <p className="text-gray-500 mb-8">
        Overview of environmental projects and activities.
      </p>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatCard title="Total Projects" value="12" icon="🌳" />

        <StatCard title="Active Projects" value="8" icon="🌱" />

        <StatCard title="Completed Projects" value="4" icon="✅" />

        <StatCard title="Trees Planted" value="850" icon="🌲" />

      </div>

      {/* Progress */}
      <div className="bg-white p-6 rounded-xl shadow-sm mt-8">

        <h2 className="text-xl font-bold text-green-900 mb-4">
          Tree Plantation Progress
        </h2>

        <div className="flex justify-between mb-2">

          <span>850 / 1000 Trees</span>

          <span className="font-bold text-green-700">
            85%
          </span>

        </div>

        <ProgressBar percentage={85} />

      </div>

      {/* Recent Activities */}
      <div className="bg-white p-6 rounded-xl shadow-sm mt-8">

        <h2 className="text-xl font-bold text-green-900 mb-4">
          Recent Activities
        </h2>

        <p className="text-gray-600 py-2">
          🌱 100 trees planted in Bengaluru.
        </p>

        <p className="text-gray-600 py-2">
          💧 Lake cleaning activity completed.
        </p>

        <p className="text-gray-600 py-2">
          ♻️ 50 kg recyclable waste collected.
        </p>

      </div>

    </div>
  );
}

export default Dashboard;