function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-green-100">
      <div className="text-3xl mb-3">{icon}</div>

      <p className="text-gray-500">{title}</p>

      <h2 className="text-3xl font-bold text-green-800 mt-2">
        {value}
      </h2>
    </div>
  );
}

export default StatCard;