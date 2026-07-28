import { useEffect, useState } from "react";
import type { WatchlistItem } from "../types/watchlist";
import {
  getWatchlist,
  removeWatchlist,
} from "../services/watchlist";

const Watchlist = () => {
  const [stocks, setStocks] = useState<WatchlistItem[]>([]);

  useEffect(() => {
    setStocks(getWatchlist());
  }, []);

  const handleDelete = (ticker: string) => {
    removeWatchlist(ticker);
    setStocks(getWatchlist());
  };

  return (
    <div className="max-w-6xl mx-auto">

      <h1 className="text-4xl font-bold mb-8">
        ⭐ My Watchlist
      </h1>

      {stocks.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-600">
            No Stocks Added
          </h2>

          <p className="mt-3 text-gray-500">
            Search stocks and add them to your watchlist.
          </p>
        </div>
      ) : (
        <div className="space-y-5">

          {stocks.map((stock) => (

            <div
              key={stock.ticker}
              className="bg-white shadow rounded-xl p-5 flex justify-between items-center"
            >

              <div>

                <h2 className="text-2xl font-bold">
                  {stock.name}
                </h2>

                <p>{stock.ticker}</p>

                <p>{stock.market}</p>

                <p>{stock.exchange}</p>

              </div>

              <button
                onClick={() => handleDelete(stock.ticker)}
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded"
              >
                Remove
              </button>

            </div>

          ))}

        </div>
      )}

    </div>
  );
};

export default Watchlist;