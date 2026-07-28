import { useState } from "react";

import SearchBar from "../components/SearchBar";
import StockCard from "../components/StockCard";
import Loader from "../components/Loader";

import { searchStocks } from "../services/api";

import type { Stock } from "../types/stock";

const Search = () => {
  const [keyword, setKeyword] = useState("");
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!keyword.trim()) return;

    try {
      setLoading(true);

      const data = await searchStocks(keyword);

      setStocks(data.results || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Search Stocks
      </h1>

      <SearchBar
        keyword={keyword}
        setKeyword={setKeyword}
        onSearch={handleSearch}
      />

      {loading && <Loader />}

      <div className="mt-6">
        {stocks.length > 0 ? (
          stocks.map((stock) => (
            <StockCard
              key={stock.ticker}
              stock={stock}
            />
          ))
        ) : (
          <p className="text-gray-500">
            Search for a stock to see results.
          </p>
        )}
      </div>
    </div>
  );
};

export default Search;