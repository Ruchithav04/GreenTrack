function Users() {
  const users = [
    { name: "Admin", role: "Administrator" },
    { name: "Project Manager", role: "Manager" },
    { name: "Team Member", role: "Staff" }
  ];

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold text-green-900 mb-6">
        User Management
      </h1>

      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-green-100">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Role</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr key={index} className="border-t">
                <td className="p-4">{user.name}</td>
                <td className="p-4">{user.role}</td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}

export default Users;