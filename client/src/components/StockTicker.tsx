import { useEffect, useState } from "react";
import api from "../services/api";

interface Quote {
  symbol: string;
  price: number;
}

const symbols = ["AAPL"];

const StockTicker = () => {
  const [stocks, setStocks] = useState<Quote[]>([]);

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const result = await Promise.all(
          symbols.map(async (symbol) => {
            const res = await api.get(`/quote/${symbol}`);

            const quote = res.data.results?.[0];

            return {
              symbol,
              price: quote?.c ?? 0, // Previous Close Price
            };
          })
        );

        setStocks(result);
      } catch (err) {
        console.log(err);
      }
    };

    fetchStocks();

    // const timer = setInterval(fetchStocks, 60000);

    // return () => clearInterval(timer);
  }, []);

  return (
    <div className="overflow-hidden bg-slate-900 text-white py-2">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...stocks, ...stocks].map((stock, index) => (
          <div
            key={index}
            className="mx-8 flex items-center gap-2"
          >
            <span className="font-semibold">
              {stock.symbol}
            </span>

            <span className="text-green-400">
              ${stock.price.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StockTicker;