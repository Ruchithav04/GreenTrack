function AddProject() {
  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold text-green-900 mb-6">
        Add New Project
      </h1>

      <form className="bg-white p-6 rounded-xl shadow-sm max-w-2xl">

        <label className="block mb-2">Project Name</label>
        <input
          type="text"
          placeholder="Enter project name"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <label className="block mb-2">Location</label>
        <input
          type="text"
          placeholder="Enter location"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <label className="block mb-2">Target</label>
        <input
          type="number"
          placeholder="Enter project target"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <label className="block mb-2">Description</label>
        <textarea
          placeholder="Describe the project"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <button
          type="button"
          className="bg-green-800 text-white px-6 py-3 rounded-lg"
        >
          Save Project
        </button>

      </form>
    </div>
  );
}

export default AddProject;