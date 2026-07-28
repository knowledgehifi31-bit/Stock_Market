import axios from "axios";

import type { SearchResponse } from "../types/stock";
import type { Company } from "../types/company";
import type { QuoteResponse } from "../types/quote";
import type { News } from "../types/news";
import type { ChartData } from "../types/chart";

// ==================================
// Axios Instance
// ==================================

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL || "http://localhost:8787/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;

// ==============================
// Search Stocks
// ==============================

export const searchStocks = async (
  keyword: string
): Promise<SearchResponse> => {
  const res = await api.get("/stocks/search", {
    params: {
      keyword,
    },
  });

  return res.data;
};

// ==============================
// Company Details
// ==============================

export const getCompany = async (
  symbol: string
): Promise<Company> => {
  const res = await api.get(`/stocks/company/${symbol}`);

  return res.data;
};

// ==============================
// Stock Quote
// ==============================

export const getQuote = async (
  symbol: string
): Promise<QuoteResponse> => {
  const res = await api.get(`/stocks/quote/${symbol}`);

  return res.data;
};

// ==============================
// Historical Chart
// ==============================

export const getChartData = async (
  symbol: string
): Promise<ChartData[]> => {
  const res = await api.get(`/stocks/chart/${symbol}`);

  return res.data;
};

// ==============================
// Market News
// ==============================

export const getNews = async (): Promise<News[]> => {
  const res = await api.get("/news");

  return res.data.results || [];
};

// ==============================
// AI Chat
// ==============================

export const askAI = async (prompt: string) => {
  const res = await api.post("/ai", {
    prompt,
  });

  return res.data;
};