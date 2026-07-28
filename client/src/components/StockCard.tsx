import { useNavigate } from "react-router-dom";
import type { Stock } from "../types/stock";
import { addWatchlist } from "../services/watchlist";

interface Props {
  stock: Stock;
}

const StockCard = ({ stock }: Props) => {
  const navigate = useNavigate();

  const handleWatchlist = () => {
    addWatchlist({
      ticker: stock.ticker,
      name: stock.name,
      market: stock.market,
      exchange: stock.primary_exchange,
    });

    alert(`${stock.ticker} added to Watchlist`);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6 hover:shadow-2xl transition duration-300">

      <div className="flex justify-between items-start">

        <div>
          <h2 className="text-2xl font-bold">
            {stock.name}
          </h2>

          <p className="text-gray-500 mt-1">
            {stock.ticker}
          </p>

          <p className="mt-3">
            <strong>Market:</strong> {stock.market}
          </p>

          <p>
            <strong>Exchange:</strong> {stock.primary_exchange}
          </p>
        </div>

        <div className="text-4xl">
          📈
        </div>

      </div>

      <div className="flex gap-4 mt-6">

        <button
          onClick={() => navigate(`/stock/${stock.ticker}`)}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
        >
          View Details
        </button>

        <button
          onClick={handleWatchlist}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 rounded-lg"
        >
          ⭐ Add
        </button>

      </div>

    </div>
  );
};

export default StockCard;