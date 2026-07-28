import { Link } from "react-router-dom";
import { TrendingUp } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-blue-700 text-white px-8 py-4 flex justify-between items-center shadow">

      <Link
        to="/"
        className="flex items-center gap-3 text-2xl font-bold"
      >
        <TrendingUp size={30} />
        Pulse Market
      </Link>

      <div className="flex gap-6 text-lg">

        <Link to="/">Dashboard</Link>

        <Link to="/search">Search</Link>

        <Link to="/watchlist">Watchlist</Link>

        <Link to="/news">News</Link>

        <Link to="/ai">AI</Link>

      </div>

    </nav>
  );
};

export default Navbar;