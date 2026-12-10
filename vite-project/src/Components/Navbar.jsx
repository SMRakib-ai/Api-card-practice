
import { NavLink } from "react-router-dom";

function Navbar() {
  const navItems = [
    { name: "Posts", path: "/posts" },
    { name: "Users", path: "/users" },
    { name: "Albums", path: "/albums" },
    { name: "Photos", path: "/photos" },
    { name: "Comments", path: "/comments" },
    { name: "Todos", path: "/todos" },
  ];

  return (
    <nav className="bg-gray-900 text-white p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">API Explorer</h1>

        <div className="flex gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "text-yellow-400 font-bold"
                  : "hover:text-yellow-400"
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
