function Reports() {
  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold text-green-900 mb-6">
        Project Reports
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-bold text-lg">Total Projects</h2>
          <p className="text-3xl text-green-700 mt-3">12</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-bold text-lg">Trees Planted</h2>
          <p className="text-3xl text-green-700 mt-3">850</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-bold text-lg">Completion Rate</h2>
          <p className="text-3xl text-green-700 mt-3">85%</p>
        </div>

      </div>
    </div>
  );
}

export default Reports;