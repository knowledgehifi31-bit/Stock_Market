import type { WatchlistItem } from "../types/watchlist";

const STORAGE_KEY = "pulse-watchlist";

export const getWatchlist = (): WatchlistItem[] => {
  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
};

export const saveWatchlist = (
  list: WatchlistItem[]
) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(list)
  );
};

export const addWatchlist = (
  stock: WatchlistItem
) => {
  const list = getWatchlist();

  const exists = list.find(
    (item) => item.ticker === stock.ticker
  );

  if (!exists) {
    list.push(stock);

    saveWatchlist(list);
  }
};

export const removeWatchlist = (
  ticker: string
) => {
  const list = getWatchlist().filter(
    (item) => item.ticker !== ticker
  );

  saveWatchlist(list);
};