function Projects() {
  const projects = [
    { name: "Tree Plantation Drive", location: "Bengaluru", status: "Active" },
    { name: "Lake Cleaning Project", location: "Mysuru", status: "Completed" },
    { name: "Waste Management", location: "Tumakuru", status: "Active" }
  ];

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold text-green-900 mb-6">
        Environmental Projects
      </h1>

      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

        <table className="w-full text-left">
          <thead className="bg-green-100">
            <tr>
              <th className="p-4">Project Name</th>
              <th className="p-4">Location</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {projects.map((project, index) => (
              <tr key={index} className="border-t">
                <td className="p-4">{project.name}</td>
                <td className="p-4">{project.location}</td>
                <td className="p-4 text-green-700">{project.status}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default Projects;