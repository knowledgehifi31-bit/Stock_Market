import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div>

      <h1 className="text-4xl font-bold mb-8">
        📊 Pulse Market Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-6">

        <div
          onClick={() => navigate("/search")}
          className="bg-blue-600 text-white p-6 rounded-xl shadow cursor-pointer hover:scale-105 transition"
        >
          <h2 className="text-2xl font-bold">
            📈 Search Stocks
          </h2>

          <p className="mt-3">
            Find any listed company.
          </p>
        </div>

        <div
          onClick={() => navigate("/watchlist")}
          className="bg-green-600 text-white p-6 rounded-xl shadow cursor-pointer hover:scale-105 transition"
        >
          <h2 className="text-2xl font-bold">
            ⭐ Watchlist
          </h2>

          <p className="mt-3">
            Track your favourite companies.
          </p>
        </div>

        <div
          onClick={() => navigate("/news")}
          className="bg-orange-500 text-white p-6 rounded-xl shadow cursor-pointer hover:scale-105 transition"
        >
          <h2 className="text-2xl font-bold">
            📰 Market News
          </h2>

          <p className="mt-3">
            Latest financial news.
          </p>
        </div>

        <div
          onClick={() => navigate("/ai")}
          className="bg-purple-600 text-white p-6 rounded-xl shadow cursor-pointer hover:scale-105 transition"
        >
          <h2 className="text-2xl font-bold">
            🤖 AI Assistant
          </h2>

          <p className="mt-3">
            Ask AI about the stock market.
          </p>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;