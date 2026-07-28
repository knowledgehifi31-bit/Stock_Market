export interface Stock {
  ticker: string;
  name: string;
  market: string;
  primary_exchange: string;
  type: string;
  active: boolean;
}

export interface SearchResponse {
  results: Stock[];
}