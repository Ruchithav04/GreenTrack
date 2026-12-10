function Activities() {
  const activities = [
    "Planted 100 trees in Bengaluru",
    "Completed lake cleaning inspection",
    "Collected 50 kg of recyclable waste"
  ];

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold text-green-900 mb-6">
        Project Activities
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-sm">

        {activities.map((activity, index) => (
          <div key={index} className="border-b p-4">
            🌱 {activity}
          </div>
        ))}

      </div>
    </div>
  );
}

export default Activities;