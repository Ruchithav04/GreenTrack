import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "📊" },
    { name: "Projects", path: "/projects", icon: "🌳" },
    { name: "Activities", path: "/activities", icon: "🌱" },
    { name: "Reports", path: "/reports", icon: "📈" },
    { name: "Users", path: "/users", icon: "👥" },
  ];

  return (
    <aside className="w-60 bg-green-950 text-white min-h-screen p-5">

      <h2 className="text-xl font-bold mb-8">
        Main Menu
      </h2>

      {menuItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `block p-3 mb-3 rounded-lg transition ${
              isActive
                ? "bg-green-600 text-white"
                : "hover:bg-green-800"
            }`
          }
        >
          <span className="mr-3">{item.icon}</span>
          {item.name}
        </NavLink>
      ))}

    </aside>
  );
}

export default Sidebar;