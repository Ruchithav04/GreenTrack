function ProjectDetails() {
  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold text-green-900 mb-6">
        Project Details
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-sm">

        <h2 className="text-2xl font-bold mb-3">
          Tree Plantation Drive
        </h2>

        <p className="text-gray-600 mb-2">
          Location: Bengaluru
        </p>

        <p className="text-gray-600 mb-2">
          Target: 1000 Trees
        </p>

        <p className="text-gray-600 mb-2">
          Achieved: 850 Trees
        </p>

        <p className="text-green-700 font-semibold">
          Status: Active
        </p>

      </div>
    </div>
  );
}

export default ProjectDetails;