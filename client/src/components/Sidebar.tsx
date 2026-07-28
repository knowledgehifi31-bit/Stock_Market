import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-64 min-h-screen bg-white shadow">

      <nav className="flex flex-col p-5 gap-3">

        <NavLink
          to="/"
          className="p-3 rounded hover:bg-blue-100"
        >
          🏠 Dashboard
        </NavLink>

        <NavLink
          to="/search"
          className="p-3 rounded hover:bg-blue-100"
        >
          🔍 Search Stocks
        </NavLink>

        <NavLink
          to="/watchlist"
          className="p-3 rounded hover:bg-blue-100"
        >
          ⭐ Watchlist
        </NavLink>

        <NavLink
          to="/news"
          className="p-3 rounded hover:bg-blue-100"
        >
          📰 Market News
        </NavLink>

        <NavLink
          to="/ai"
          className="p-3 rounded hover:bg-blue-100"
        >
          🤖 AI Assistant
        </NavLink>

      </nav>
    </aside>
  );
};

export default Sidebar;