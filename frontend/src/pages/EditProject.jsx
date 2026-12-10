function EditProject() {
  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold text-green-900 mb-6">
        Edit Project
      </h1>

      <form className="bg-white p-6 rounded-xl shadow-sm max-w-2xl">

        <label className="block mb-2">Project Name</label>
        <input
          type="text"
          defaultValue="Tree Plantation Drive"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <label className="block mb-2">Location</label>
        <input
          type="text"
          defaultValue="Bengaluru"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <label className="block mb-2">Target</label>
        <input
          type="number"
          defaultValue="1000"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <button
          type="button"
          className="bg-green-800 text-white px-6 py-3 rounded-lg"
        >
          Update Project
        </button>

      </form>
    </div>
  );
}

export default EditProject;