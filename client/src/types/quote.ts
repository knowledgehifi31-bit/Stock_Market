export interface QuoteData {
  T: string;   // Ticker
  c: number;   // Close Price
  h: number;   // High
  l: number;   // Low
  o: number;   // Open
  v: number;   // Volume
}

export interface QuoteResponse {
  ticker: string;
  results: QuoteData[];
}