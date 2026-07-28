import axios from "axios";
import dotenv from "dotenv";

dotenv.config();


const API_KEY = process.env.POLYGON_API_KEY;


// =============================
// Search Stocks
// =============================

export const searchStock = async (keyword) => {

    const response = await axios.get(
        "https://api.polygon.io/v3/reference/tickers",
        {
            params:{
                search: keyword,
                active:true,
                apiKey:API_KEY,
            }
        }
    );


    return response.data;

};



// =============================
// Previous Close Price
// =============================

export const getQuote = async(symbol)=>{

    const response = await axios.get(
        `https://api.polygon.io/v2/aggs/ticker/${symbol}/prev`,
        {
            params:{
                adjusted:true,
                apiKey:API_KEY,
            }
        }
    );


    return response.data;

};



// =============================
// Company Details
// =============================

export const getCompanyOverview = async(symbol)=>{


    const response = await axios.get(
        `https://api.polygon.io/v3/reference/tickers/${symbol}`,
        {
            params:{
                apiKey:API_KEY,
            }
        }
    );


    return response.data;

};



// =============================
// Historical Chart Data
// =============================

export const getChartData = async(symbol)=>{


    const response = await axios.get(

        `https://api.polygon.io/v2/aggs/ticker/${symbol}/range/1/day/2025-01-01/2026-12-31`,

        {
            params:{
                adjusted:true,
                sort:"asc",
                limit:365,
                apiKey:API_KEY,
            }
        }

    );


    // IMPORTANT FIX
    // Return only array for React Chart component

    return response.data.results || [];


};